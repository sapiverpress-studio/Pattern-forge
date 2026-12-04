(function(root){
'use strict';
// A crop for a sparse regular repeat must join the same motif phase, not merely
// have a low average RGB difference dominated by background. Never erase motifs.
function backgroundMask(image){
 const {w,h}=image,b=image.buf||image.pixels,n=w*h,bins=new Uint32Array(32768),sums=new Float64Array(32768*3);let transparent=0;
 for(let i=0;i<n;i++){const p=i*4;if(b[p+3]<16){transparent++;continue;}if(b[p+3]<245)continue;const k=(b[p]>>3)*1024+(b[p+1]>>3)*32+(b[p+2]>>3);bins[k]++;for(let c=0;c<3;c++)sums[k*3+c]+=b[p+c];}
 const alpha=transparent/n>.3;let k=0;for(let i=1;i<bins.length;i++)if(bins[i]>bins[k])k=i;
 if(!alpha&&bins[k]/n<.2)return null;
 const bg=alpha?[0,0,0,0]:[0,1,2].map(c=>sums[k*3+c]/bins[k]).concat(255);
 const fg=(p,a)=>alpha?a[p+3]>16:a[p+3]>16&&Math.max(Math.abs(a[p]-bg[0]),Math.abs(a[p+1]-bg[1]),Math.abs(a[p+2]-bg[2]))>12;
 const mask=new Uint8Array(n),xs=new Uint32Array(w),ys=new Uint32Array(h);let count=0;
 for(let i=0;i<n;i++)if(fg(i*4,b)){mask[i]=1;xs[i%w]++;ys[Math.floor(i/w)]++;count++;}
 if(count<20||count/n>.48)return null;
 return {bg,alpha,mask,xs,ys,fg};
}
function gutters(projection){
 const result=[];for(let i=0;i<projection.length;){if(projection[i]){i++;continue;}const start=i;while(i<projection.length&&!projection[i])i++;if(i-start>=3)result.push({lo:start,hi:i,mid:Math.floor((start+i)/2),length:i-start});}return result;
}
function phaseError(image,mask,axis,k){
 const {w,h}=image,b=image.buf||image.pixels,dx=axis==='x'?k:0,dy=axis==='y'?k:0;let count=0,err=0;
 for(let y=0;y<h-dy;y+=2)for(let x=0;x<w-dx;x+=2){const i=y*w+x,j=(y+dy)*w+x+dx;if(!mask[i]&&!mask[j])continue;count++;if(mask[i]!==mask[j]){err+=1;continue;}const a=i*4,c=j*4;err+=Math.min(1,(Math.abs(b[a]-b[c])+Math.abs(b[a+1]-b[c+1])+Math.abs(b[a+2]-b[c+2])+Math.abs(b[a+3]-b[c+3]))/300);}
 return count>=12?err/count:1;
}
function choices(image,mask,axis,gaps,coverage){
 const n=axis==='x'?image.w:image.h,cache=new Map(),result=[];
 for(let i=0;i<gaps.length;i++)for(let j=i+1;j<gaps.length;j++){
  const a=gaps[i],b=gaps[j],external=a.lo===0||b.hi===n;
  const gapError=external?0:Math.abs(a.length-b.length)/Math.max(a.length,b.length);if(gapError>.5)continue;
  for(let k=Math.max(24,Math.ceil(n*.22),b.lo+1-(a.hi-2));k<=Math.min(Math.floor(n*.88),b.hi-2-(a.lo+1));k++){
   const lo=Math.max(a.lo+1,b.lo+1-k),hi=Math.min(a.hi-2,b.hi-2-k);if(lo>hi)continue;
   if(!cache.has(k))cache.set(k,phaseError(image,mask,axis,k));const e=cache.get(k);if(e>.46)continue;
   const start=Math.max(lo,Math.min(hi,Math.round((a.mid+b.mid-k)/2)));
   const centreError=(Math.abs(start-a.mid)/a.length+Math.abs(start+k-b.mid)/b.length)/2;
   result.push({start,size:k,score:e+.12*gapError+.035*centreError+.04*Math.max(0,coverage-k/n)+(external?.02:0)});
  }
 }
 return result.sort((a,b)=>a.score-b.score||b.size-a.size).slice(0,12);
}
function clearNative(source,crop,bg){
 const {w,h,pixels}=source,{x,y,w:cw,h:ch}=crop;
 if(x<0||y<0||x+cw>w||y+ch>h||cw<32||ch<32)return false;
 const isClear=(xx,yy)=>{const i=(yy*w+xx)*4;return bg.alpha?pixels[i+3]<=16:pixels[i+3]>=245&&Math.max(Math.abs(pixels[i]-bg.bg[0]),Math.abs(pixels[i+1]-bg.bg[1]),Math.abs(pixels[i+2]-bg.bg[2]))<=24;};
 for(let j=0;j<ch;j++)for(let k=0;k<2;k++)if(!isClear(x+k,y+j)||!isClear(x+cw-1-k,y+j))return false;
 for(let i=0;i<cw;i++)for(let k=0;k<2;k++)if(!isClear(x+i,y+k)||!isClear(x+i,y+ch-1-k))return false;
 return true;
}
function select(image,source,coverage=.5){
 const bg=backgroundMask(image);if(!bg)return {kind:'not-applicable'};
 const gx=gutters(bg.xs),gy=gutters(bg.ys);
 // Small foreground components with many complete blank gutters are discrete
 // artwork, regardless of their count. Irregular isolated motifs retain the
 // separate existing whole-object recovery path.
 if(gx.length<3||gy.length<3)return {kind:'not-applicable'};
 const xs=choices(image,bg.mask,'x',gx,coverage),ys=choices(image,bg.mask,'y',gy,coverage),pairs=[];
 for(const x of xs)for(const y of ys)pairs.push({x,y,score:x.score+y.score});pairs.sort((a,b)=>a.score-b.score);
 for(const p of pairs){const x=Math.round(p.x.start*source.w/image.w),y=Math.round(p.y.start*source.h/image.h),r=Math.round((p.x.start+p.x.size)*source.w/image.w),b=Math.round((p.y.start+p.y.size)*source.h/image.h),crop={x,y,w:r-x,h:b-y};if(clearNative(source,crop,bg))return {kind:'matched',crop,score:p.score};}
 return {kind:'no-match'};
}
function render(source,crop){
 const {x,y,w,h}=crop,pixels=new Uint8ClampedArray(w*h*4);
 for(let j=0;j<h;j++){const i=((y+j)*source.w+x)*4;pixels.set(source.pixels.subarray(i,i+w*4),j*w*4);}
 // Only background edge pixels can be affected: select() has verified a
 // two-native-pixel clear gutter all the way around this rectangle.
 for(let j=0;j<h;j++)pixels.set(pixels.subarray(j*w*4,j*w*4+4),(j*w+w-1)*4);
 for(let i=0;i<w;i++)pixels.set(pixels.subarray(i*4,i*4+4),((h-1)*w+i)*4);
 return {w,h,pixels};
}
const api={select,render,backgroundMask,gutters,phaseError};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PatternForgeRegion=api;
})(typeof window==='undefined'?globalThis:window);
