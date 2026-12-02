const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const bundle={exports:{}};new Function('module',readFileSync(join(__dirname,'../auto-seamless/repeat-repair.js'),'utf8'))(bundle);
const repair=bundle.exports;
function fixture(w,h,fn){const pixels=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++)pixels.set(fn(x,y),(y*w+x)*4);return {w,h,pixels};}
const pixel=(buf,w,x,y)=>Array.from(buf.subarray((y*w+x)*4,(y*w+x+1)*4));
function edges(out){
 for(let y=0;y<out.h;y++)assert.deepEqual(pixel(out.pixels,out.w,0,y),pixel(out.pixels,out.w,out.w-1,y));
 for(let x=0;x<out.w;x++)assert.deepEqual(pixel(out.pixels,out.w,x,0),pixel(out.pixels,out.w,x,out.h-1));
}
for(const background of [[250,244,232,255],[255,255,255,255],[40,55,70,255],[0,0,0,0]]){
 test(`complete motifs and clean joins on ${background.join(',')} background`,()=>{
  const source=fixture(160,160,(x,y)=>{
   if((x-85)**2+(y-62)**2<25**2)return [20,110,190,255];
   if((x-95)**2+(y-117)**2<10**2)return [110,65,30,255];
   if(x<28&&y>80&&y<120)return [75,65,55,255];
   return background;
  });
  const before=source.pixels.slice(),initial={x:18,y:30,w:123,h:114};
  const plan=repair.analyzeMotifs(source,160,160,initial);
  assert.ok(plan);assert.equal(plan.kept,2);assert.ok(plan.removed>=1);
  assert.ok(plan.crop.y<37,'The large motif must have space above its complete outline');
  const out=repair.renderMotifs(source,plan);assert.equal(out.failed,0);edges(out);
  assert.deepEqual(source.pixels,before,'Source artwork must not be edited');
  for(let y=0;y<out.h;y++)for(let x=0;x<out.w;x++)if(out.protect[y*out.w+x])assert.deepEqual(pixel(out.pixels,out.w,x,y),pixel(source.pixels,source.w,plan.crop.x+x,plan.crop.y+y));
  assert.deepEqual(pixel(out.pixels,out.w,22-plan.crop.x,95-plan.crop.y),background,'The clipped neighbouring fragment must be cleared');
 });
}
test('crop grows to retain a complete large motif instead of cutting it',()=>{
 const source=fixture(160,160,(x,y)=>(x-80)**2+(y-80)**2<52**2?[40,90,170,255]:[250,244,232,255]);
 const plan=repair.analyzeMotifs(source,160,160,{x:45,y:45,w:70,h:70});
 assert.ok(plan);assert.ok(plan.crop.w>105&&plan.crop.h>105);assert.equal(plan.kept,1);
 const out=repair.renderMotifs(source,plan);assert.equal(out.failed,0);edges(out);
});
test('dense fabric remains on the texture path',()=>{
 const source=fixture(160,160,(x,y)=>(x%10<4||y%10<4)?[80,55,30,255]:[250,244,232,255]);
 assert.ok(repair.analyzeMotifs(source,160,160,{x:20,y:20,w:110,h:110})===null,'Repeated weave cells must remain a texture');
});
test('texture blending matches both axes and excludes all art outside its visible sampling rectangle',()=>{
 const source=fixture(160,144,(x,y)=>[100+(x*7+y*13)%80,110+(x*11+y*3)%70,130+(x+y)%60,255]);
 const crop={x:20,y:16,w:110,h:106},overlap={x:8,y:9};
 const out=repair.renderTexture(source,crop,overlap);edges(out);assert.equal(out.w,102);assert.equal(out.h,97);
 const changed=fixture(160,144,(x,y)=>x>=20&&x<130&&y>=16&&y<122?pixel(source.pixels,160,x,y):[255,0,255,255]);
 assert.deepEqual(repair.renderTexture(changed,crop,overlap).pixels,out.pixels);
 assert.deepEqual(pixel(out.pixels,out.w,35,30),pixel(source.pixels,source.w,20+8+35,16+9+30),'Native texture interior must stay exact');
});
test('texture alpha blending cannot expose invisible RGB',()=>{
 const source=fixture(96,96,(x,y)=>x%12<6?[220,80,40,255]:[0,255,255,0]);
 const out=repair.renderTexture(source,{x:4,y:4,w:84,h:84},{x:8,y:8});edges(out);
 for(let p=0;p<out.pixels.length;p+=4)if(out.pixels[p+3])assert.deepEqual(Array.from(out.pixels.subarray(p,p+3)),[220,80,40]);
});
