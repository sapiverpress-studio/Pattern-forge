import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

// Exercise the application pixel function itself, without browser/AI dependencies.
const html=readFileSync(new URL('../auto-seamless/index.html',import.meta.url),'utf8');
const build=html.slice(html.indexOf('function buildTile('),html.indexOf('function checkTileJoins('));
assert.ok(build.startsWith('function buildTile(')&&build.includes('putImageData'));
function render(source,crop,blend=5,report=null){
 const canvas={getContext(){return {
  createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}} ,
  putImageData(out){canvas.pixels=out.data}
 }}};
 const state={source,crop};
 const context=vm.createContext({
  state,tileCanvas:canvas,
  $:id=>id==='blend'?{value:String(blend)}:{disabled:false},
  clamp:(n,a,b)=>Math.max(a,Math.min(b,n)),
  smooth:t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},
  checkTileJoins(){},paintPreview(){},paintSource(){},
  window:{dispatchEvent(){}},Event:class{}
 });
 vm.runInContext(build+'\nbuildTile();',context);
 if(report)Object.assign(report,state.blendWarnings);
 return canvas.pixels;
}
function fixture(w,h,pixel){
 const pixels=new Uint8ClampedArray(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)pixels.set(pixel(x,y),(y*w+x)*4);
 return {w,h,pixels};
}
const pixel=(buf,w,x,y)=>Array.from(buf.subarray((y*w+x)*4,(y*w+x+1)*4));
function assertEdges(buf,w,h){
 for(let y=0;y<h;y++)assert.deepEqual(pixel(buf,w,0,y),pixel(buf,w,w-1,y));
 for(let x=0;x<w;x++)assert.deepEqual(pixel(buf,w,x,0),pixel(buf,w,x,h-1));
}
for(const blend of [1,5,16])for(const transparent of [false,true]){
 test(`excluded artwork cannot affect crop at ${blend}% blend, alpha=${transparent}`,()=>{
  const crop={x:23,y:19,w:75,h:67};
  const base=fixture(128,112,(x,y)=>[x*13%256,y*17%256,(x+y)*7%256,transparent?(x*11+y*3)%256:255]);
  const changed=fixture(128,112,(x,y)=>{
   if(x>=crop.x&&x<crop.x+crop.w&&y>=crop.y&&y<crop.y+crop.h)return pixel(base.pixels,base.w,x,y);
   return [255-(x%13),0,255-(y%17),transparent?255:0];
  });
  const a=render(base,crop,blend),b=render(changed,crop,blend);
  assert.deepEqual(a,b,'Even high-contrast/transparent art outside all four sides must be excluded');
  const bx=Math.max(2,Math.round(crop.w*blend/100)),by=Math.max(2,Math.round(crop.h*blend/100));
  for(let y=by;y<crop.h-by;y++)for(let x=bx;x<crop.w-bx;x++){
   assert.deepEqual(pixel(a,crop.w,x,y),pixel(base.pixels,base.w,crop.x+x,crop.y+y),'Native interior pixels must stay exact');
  }
 });
}
test('a narrow neighbouring motif cannot bleed in from the left, top or corner',()=>{
 const crop={x:32,y:32,w:96,h:80},paper=[250,242,233,255];
 const source=fixture(160,144,(x,y)=>x<crop.x||y<crop.y?[80,75,70,255]:paper);
 const result=render(source,crop,16);
 for(let y=0;y<crop.h;y++)for(let x=0;x<crop.w;x++)assert.deepEqual(pixel(result,crop.w,x,y),paper);
});
test('blending works when the selected crop touches each source boundary',()=>{
 const source=fixture(101,93,(x,y)=>[x*2,y*2,(x+y)%256,255]);
 for(const crop of [{x:0,y:0,w:64,h:60},{x:37,y:33,w:64,h:60},{x:0,y:33,w:101,h:60},{x:37,y:0,w:64,h:93}]){
  const result=render(source,crop,16);assert.equal(result.length,crop.w*crop.h*4);
  for(let p=3;p<result.length;p+=4)assert.equal(result[p],255,'Opaque inputs must stay opaque at all source boundaries');
 }
});
test('hidden RGB in transparent pixels cannot tint a visible blended edge',()=>{
 const source=fixture(64,64,(x)=>x<32?[255,0,0,255]:[0,0,255,0]);
 const result=render(source,{x:0,y:0,w:64,h:64},16);
 assert.deepEqual(pixel(result,64,0,32),[255,0,0,255]);
 assert.deepEqual(pixel(result,64,63,32),[0,0,255,0]);
 for(let p=0;p<result.length;p+=4)if(result[p+3])assert.equal(result[p+2],0,'No visible blue may be created from invisible RGB');
});
test('a solid transparent background remains fully transparent',()=>{
 const source=fixture(64,64,(x,y)=>[x*4,y*4,255,0]);
 const result=render(source,{x:0,y:0,w:64,h:64});
 for(let p=3;p<result.length;p+=4)assert.equal(result[p],0);
});
test('equal opaque colours do not acquire bands or colour shifts',()=>{
 for(const colour of [[0,0,0,255],[255,255,255,255],[250,242,233,255],[2,110,239,255]]){
  const source=fixture(96,80,()=>colour),result=render(source,{x:13,y:11,w:64,h:60},16);
  for(let y=0;y<60;y++)for(let x=0;x<64;x++)assert.deepEqual(pixel(result,64,x,y),colour);
 }
});
test('matching borders preserve the whole crop, including motifs near the borders',()=>{
 const paper=[250,242,233,255];
 const source=fixture(96,80,(x,y)=>{
  if(x===0||x===95||y===0||y===79)return paper;
  if(y<12&&x>25&&x<65)return [70,60,50,255];
  if(x<12&&y>25&&y<65)return [15,100,40,255];
  return [180+(x*y)%60,190+(x+y)%45,170+(x*3+y)%70,255];
 });
 for(const blend of [1,5,16]){
  assert.deepEqual(render(source,{x:0,y:0,w:96,h:80},blend),source.pixels,'Matching edges must not copy or fade a nearby motif into the opposite band');
 }
});
test('compatible fabric edges are matched while the alternating texture remains visible',()=>{
 const source=fixture(96,80,x=>{
  const grain=x===0||x===95?0:x%2?4:-4;
  const v=100+Math.floor(x/8)+grain;
  return [v,v+10,v+20,255];
 });
 const report={},result=render(source,{x:0,y:0,w:96,h:80},16,report);
 assertEdges(result,96,80);
 assert.deepEqual(report,{rows:0,columns:0});
 for(let x=82;x<93;x++){
  assert.ok(Math.abs(result[(26*96+x+1)*4]-result[(26*96+x)*4])>=5,'Fine alternating grain must not be averaged away');
 }
});
test('incompatible motif edges are preserved and reported instead of stretched or ghosted',()=>{
 for(const axis of ['x','y']){
  const source=fixture(96,80,(x,y)=>(axis==='x'?x<10&&y>20&&y<60:y<10&&x>20&&x<60)?[80,65,50,255]:[250,242,233,255]);
  const report={},result=render(source,{x:0,y:0,w:96,h:80},16,report);
  assert.deepEqual(result,source.pixels,'A cut motif must remain unchanged rather than smear into the background');
  assert.ok(report[axis==='x'?'rows':'columns']>0,'An unrepairable motif edge must be reported for review');
  assert.equal(report[axis==='x'?'columns':'rows'],0);
 }
});
