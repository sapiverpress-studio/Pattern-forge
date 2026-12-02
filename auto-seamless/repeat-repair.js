(function(root){
'use strict';
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
function morphology(mask,w,h,dilate){
 const out=new Uint8Array(mask.length);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let value=dilate?0:1;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
   const xx=x+dx,yy=y+dy,v=xx>=0&&xx<w&&yy>=0&&yy<h?mask[yy*w+xx]:0;
   value=dilate?(value||v):(value&&v);
  }
  out[y*w+x]=value?1:0;
 }
 return out;
}
function analyzeMotifs(image,nativeWidth,nativeHeight,initial){
 const {w,h}=image,buf=image.buf||image.pixels,n=w*h;
 const histogram=new Uint32Array(32768),sums=new Float64Array(32768*3);
 let transparent=0;
 for(let i=0;i<n;i++){
  const p=i*4;if(buf[p+3]<16){transparent++;continue;}
  if(buf[p+3]<245)continue;
  const bin=((buf[p]>>3)<<10)|((buf[p+1]>>3)<<5)|(buf[p+2]>>3);
  histogram[bin]++;for(let ch=0;ch<3;ch++)sums[bin*3+ch]+=buf[p+ch];
 }
 const alpha=transparent/n>.3;
 let winner=0;for(let i=1;i<histogram.length;i++)if(histogram[i]>histogram[winner])winner=i;
 if(!alpha&&histogram[winner]/n<.2)return null;
 const background=alpha?[0,0,0,0]:[0,1,2].map(ch=>Math.round(sums[winner*3+ch]/histogram[winner]));
 if(!alpha)background.push(255);
 const tolerance=8,raw=new Uint8Array(n);let foreground=0;
 for(let i=0;i<n;i++){
  const p=i*4,fg=alpha?buf[p+3]>16:buf[p+3]>16&&Math.max(...[0,1,2].map(ch=>Math.abs(buf[p+ch]-background[ch])))>tolerance;
  raw[i]=fg?1:0;foreground+=raw[i];
 }
 if(foreground/n>.6||foreground<12)return null;
 const mask=morphology(morphology(morphology(raw,w,h,true),w,h,false),w,h,true);
 const labels=new Uint32Array(n),queue=new Int32Array(n),components=[];
 let next=0;
 for(let seed=0;seed<n;seed++)if(mask[seed]&&!labels[seed]){
  const id=++next;let read=0,write=1,minX=w,minY=h,maxX=0,maxY=0;
  queue[0]=seed;labels[seed]=id;
  while(read<write){
   const at=queue[read++],x=at%w,y=Math.floor(at/w);
   minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
    const xx=x+dx,yy=y+dy;if(xx<0||xx>=w||yy<0||yy>=h)continue;
    const to=yy*w+xx;if(mask[to]&&!labels[to]){labels[to]=id;queue[write++]=to;}
   }
  }
  components.push({id,count:write,left:Math.floor(minX*nativeWidth/w),top:Math.floor(minY*nativeHeight/h),
   right:Math.ceil((maxX+1)*nativeWidth/w),bottom:Math.ceil((maxY+1)*nativeHeight/h),
   cut:minX===0||minY===0||maxX===w-1||maxY===h-1});
 }
 // Small repeated weave cells are texture detail, not standalone art to extract.
 if(components.length>=24&&Math.max(...components.map(c=>c.count))<n*.04)return null;
 const overlap=(c,r)=>Math.max(0,Math.min(c.right,r.x+r.w)-Math.max(c.left,r.x))*Math.max(0,Math.min(c.bottom,r.y+r.h)-Math.max(c.top,r.y));
 const candidates=components.filter(c=>!c.cut&&c.count>=6&&(c.left+c.right)/2>=initial.x&&(c.left+c.right)/2<initial.x+initial.w&&(c.top+c.bottom)/2>=initial.y&&(c.top+c.bottom)/2<initial.y+initial.h&&overlap(c,initial)/((c.right-c.left)*(c.bottom-c.top))>=.35);
 if(!candidates.length)return null;
 const left=Math.min(...candidates.map(c=>c.left)),right=Math.max(...candidates.map(c=>c.right));
 const top=Math.min(...candidates.map(c=>c.top)),bottom=Math.max(...candidates.map(c=>c.bottom));
 const padding=Math.max(6,Math.round(Math.min(initial.w,initial.h)*.015));
 const width=Math.min(nativeWidth,Math.max(initial.w,right-left+padding*2));
 const height=Math.min(nativeHeight,Math.max(initial.h,bottom-top+padding*2));
 const minX=Math.max(0,right+padding-width),maxX=Math.min(nativeWidth-width,left-padding);
 const minY=Math.max(0,bottom+padding-height),maxY=Math.min(nativeHeight-height,top-padding);
 if(minX>maxX||minY>maxY)return null;
 const crop={x:Math.round(clamp(initial.x,minX,maxX)),y:Math.round(clamp(initial.y,minY,maxY)),w:width,h:height};
 const keep=new Uint8Array(next+1);let kept=0,removed=0;
 for(const c of components){
  if(!c.cut&&c.left>=crop.x+2&&c.top>=crop.y+2&&c.right<=crop.x+crop.w-2&&c.bottom<=crop.y+crop.h-2){keep[c.id]=1;kept++;}
  else if(overlap(c,crop))removed++;
 }
 if(!kept)return null;
 // Dense/connected designs are textures. Do not erase a large part of their art.
 let keptArea=0,removedArea=0;
 for(let ay=0;ay<h;ay++)for(let ax=0;ax<w;ax++){
  const xx=(ax+.5)*nativeWidth/w,yy=(ay+.5)*nativeHeight/h,id=labels[ay*w+ax];
  if(!id||xx<crop.x||xx>=crop.x+crop.w||yy<crop.y||yy>=crop.y+crop.h)continue;
  if(keep[id])keptArea++;else removedArea++;
 }
 if(removedArea>keptArea*.7)return null;
 return {crop,labels,keep,analysisWidth:w,analysisHeight:h,nativeWidth,nativeHeight,background,tolerance,alpha,kept,removed,padding};
}
function copyCrop(source,crop){
 const out=new Uint8ClampedArray(crop.w*crop.h*4);
 for(let row=0;row<crop.h;row++){
  const at=((crop.y+row)*source.w+crop.x)*4;
  out.set(source.pixels.subarray(at,at+crop.w*4),row*crop.w*4);
 }
 return out;
}
function renderMotifs(source,plan,blendPercent=.05){
 const c=plan.crop,{w,h}=c,pixels=copyCrop(source,c),mask=new Uint8Array(w*h),protect=new Uint8Array(w*h);
 let removedPixels=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const ax=clamp(Math.floor((c.x+x+.5)*plan.analysisWidth/source.w),0,plan.analysisWidth-1);
  const ay=clamp(Math.floor((c.y+y+.5)*plan.analysisHeight/source.h),0,plan.analysisHeight-1);
  const id=plan.labels[ay*plan.analysisWidth+ax],at=y*w+x;
  if(id&&plan.keep[id])protect[at]=1;
  else if(id){mask[at]=1;removedPixels++;}
 }
 const isBackground=at=>!mask[at]&&!protect[at]&&(plan.alpha?pixels[at*4+3]<16:Math.max(...[0,1,2].map(ch=>Math.abs(pixels[at*4+ch]-plan.background[ch])))<=plan.tolerance*2);
 // Continue the local background across each excluded fragment. Whole motifs
 // are protected; the source image and all retained artwork remain untouched.
 for(let y=0;y<h;y++)for(let x=0;x<w;){
  if(!mask[y*w+x]){x++;continue;}
  const start=x;while(x<w&&mask[y*w+x])x++;const end=x;
  let l=start-1,r=end;
  while(l>=0&&!isBackground(y*w+l))l--;
  while(r<w&&!isBackground(y*w+r))r++;
  const a=l>=0?Array.from(pixels.subarray((y*w+l)*4,(y*w+l)*4+4)):plan.background;
  const b=r<w?Array.from(pixels.subarray((y*w+r)*4,(y*w+r)*4+4)):a;
  const aa=l>=0?a:b;
  for(let xx=start;xx<end;xx++){
   const p=(y*w+xx)*4,t=(xx-start+1)/(end-start+1);
   if(plan.alpha){pixels.fill(0,p,p+4);continue;}
   for(let ch=0;ch<3;ch++)pixels[p+ch]=Math.round(aa[ch]*(1-t)+b[ch]*t);
   pixels[p+3]=255;
  }
 }
 // Only the reconstructed background is adjusted at the seam, never motif art.
 function finishLine(start,stride,length,band){
  const end=start+(length-1)*stride;
  if(protect[start]||protect[end])return false;
  const delta=[0,1,2,3].map(ch=>pixels[start*4+ch]-pixels[end*4+ch]);
  if(plan.alpha){pixels.fill(0,start*4,start*4+4);pixels.fill(0,end*4,end*4+4);return true;}
  if(Math.max(...delta.map(Math.abs))>plan.tolerance*4)return false;
  for(let i=length-band;i<length;i++){
   const at=start+i*stride;if(protect[at])continue;
   const t=smooth((i-(length-band))/(band-1||1));
   for(let ch=0;ch<4;ch++)pixels[at*4+ch]=Math.round(clamp(pixels[at*4+ch]+delta[ch]*t,0,255));
  }
  pixels.set(pixels.subarray(start*4,start*4+4),end*4);return true;
 }
 const bx=Math.max(2,Math.round(w*blendPercent)),by=Math.max(2,Math.round(h*blendPercent));let failed=0;
 for(let y=0;y<h;y++)if(!finishLine(y*w,1,w,bx))failed++;
 for(let x=0;x<w;x++)if(!finishLine(x,w,h,by))failed++;
 return {pixels,w,h,protect,removedPixels,failed};
}
function renderTexture(source,crop,overlap){
 const input=copyCrop(source,crop),cw=crop.w,bx=overlap.x,by=overlap.y,w=cw-bx,h=crop.h-by;
 const pixels=new Uint8ClampedArray(w*h*4);
 for(let row=0;row<h;row++)for(let col=0;col<w;col++){
  const tx=col>=w-bx?smooth((col-(w-bx))/(bx-1||1)):0,ty=row>=h-by?smooth((row-(h-by))/(by-1||1)):0;
  const xA=bx+col,yA=by+row,xB=tx?xA-w:xA,yB=ty?yA-h:yA;
  const a=(yA*cw+xA)*4,b=(yA*cw+xB)*4,c=(yB*cw+xA)*4,d=(yB*cw+xB)*4,p=(row*w+col)*4;
  const wa=(1-tx)*(1-ty)*input[a+3],wb=tx*(1-ty)*input[b+3],wc=(1-tx)*ty*input[c+3],wd=tx*ty*input[d+3],alpha=wa+wb+wc+wd;
  pixels[p+3]=Math.round(alpha);
  for(let ch=0;ch<3;ch++)pixels[p+ch]=alpha?Math.round((input[a+ch]*wa+input[b+ch]*wb+input[c+ch]*wc+input[d+ch]*wd)/alpha):0;
 }
 for(let y=0;y<h;y++)pixels.set(pixels.subarray(y*w*4,y*w*4+4),(y*w+w-1)*4);
 for(let x=0;x<w;x++)pixels.set(pixels.subarray(x*4,x*4+4),((h-1)*w+x)*4);
 return {pixels,w,h};
}
const api={analyzeMotifs,renderMotifs,renderTexture};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
else root.PatternForgeRepeatRepair=api;
})(typeof window==='undefined'?globalThis:window);
