const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const bundle={exports:{}};new Function('module',readFileSync(join(__dirname,'../auto-seamless/region-selector.js'),'utf8'))(bundle);
const api=bundle.exports;
function fixture(w,h,fn){const pixels=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++)pixels.set(fn(x,y),(y*w+x)*4);return {w,h,pixels};}
const cream=[249,240,227,255],pink=[220,112,145,255],green=[60,110,50,255];
for(const bg of [cream,[0,0,0,0]])test('dense rows of small discrete motifs keep complete native art and phase',()=>{
 const s=fixture(240,240,(x,y)=>{const a=x%40,b=y%40;if((a-12)**2+(b-10)**2<36)return pink;if((a-31)**2+(b-30)**2<25)return green;return bg;});
 const r=api.select(s,s,.5);assert.equal(r.kind,'matched');assert.equal(r.crop.w%40,0);assert.equal(r.crop.h%40,0);
 const c=r.crop,out=api.render(s,c);
 for(let y=0;y<out.h;y++){assert.deepEqual(out.pixels.subarray(y*out.w*4,y*out.w*4+4),out.pixels.subarray((y*out.w+out.w-1)*4,(y*out.w+out.w)*4));}
 for(let y=1;y<out.h-1;y++)for(let x=1;x<out.w-1;x++){const a=(y*out.w+x)*4,b=((c.y+y)*s.w+c.x+x)*4;assert.deepEqual(out.pixels.subarray(a,a+4),s.pixels.subarray(b,b+4));}
 assert.deepEqual(out.pixels.subarray(0,out.w*4),out.pixels.subarray((out.h-1)*out.w*4));
});
test('native-only obstruction at every apparent gutter prevents crop acceptance',()=>{
 const coarse=fixture(240,240,(x,y)=>x%40>10&&x%40<20&&y%40>10&&y%40<20?pink:cream);
 const native=fixture(240,240,()=>pink);
 assert.equal(api.select(coarse,native).kind,'no-match');
});
test('incompatible alternating motif colours are not interchangeable',()=>{
 const s=fixture(240,240,(x,y)=>x%40>10&&x%40<20&&y%40>10&&y%40<20?(Math.floor(x/40)%2?pink:green):cream);
 const r=api.select(s,s);assert.equal(r.kind,'matched');assert.equal(r.crop.w%80,0);
});
test('dense fabric and isolated large motifs retain existing repair path',()=>{
 const fabric=fixture(240,240,(x,y)=>[100+(x*7+y*13)%80,110+(x*11+y*3)%70,130+(x+y)%60,255]);
 const owl=fixture(240,240,(x,y)=>(x-120)**2+(y-120)**2<50**2?pink:cream);
 assert.equal(api.select(fabric,fabric).kind,'not-applicable');assert.equal(api.select(owl,owl).kind,'not-applicable');
});
