import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const browser=await chromium.launch({executablePath:process.env.PF_CHROME||undefined,headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:390,height:844},acceptDownloads:true});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.route('**/api/auto-seamless-listing',route=>route.fulfill({status:503,contentType:'application/json',body:'{"error":"Offline crop/export regression"}'}));
try{
 await page.goto('http://127.0.0.1:4185/auto-seamless/',{waitUntil:'load'});
 let original;
 for(const kind of ['paper','texture','alpha']){
  const data=await page.evaluate(kind=>{
   const c=document.createElement('canvas');c.width=160;c.height=144;
   const ctx=c.getContext('2d');ctx.fillStyle='#ff00ff';ctx.fillRect(0,0,160,144);
   ctx.clearRect(32,32,96,80);
   if(kind!=='alpha'){ctx.fillStyle='#faf2e9';ctx.fillRect(32,32,96,80);}
   if(kind==='texture'){
    const image=ctx.getImageData(32,32,96,80);
    for(let y=0;y<80;y++)for(let x=0;x<96;x++){
     const p=(y*96+x)*4,v=100+Math.round(20*Math.sin(x*.2)+15*Math.cos(y*.2));
     image.data.set([v,v+10,v-10,255],p);
    }
    ctx.putImageData(image,32,32);
   }else{
    ctx.fillStyle='#175fa5';ctx.fillRect(65,60,24,20);
   }
   return c.toDataURL('image/png').split(',')[1];
  },kind);
  original=Buffer.from(data,'base64');
  await page.locator('#upload').setInputFiles({name:`crop-${kind}.png`,mimeType:'image/png',buffer:original});
  await page.waitForFunction(()=>!state.busy&&!!state.tile);
  const expected=await page.evaluate(()=>{
   state.repair=null;state.crop={x:32,y:32,w:96,h:80};document.querySelector('#blend').value='16';buildTile();
   return Array.from(tileCanvas.getContext('2d').getImageData(0,0,96,80).data);
  });
  const afterOutsideChange=await page.evaluate(()=>{
   const s=state.source,c=state.crop;
   for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++){
    if(x<c.x||x>=c.x+c.w||y<c.y||y>=c.y+c.h)s.pixels.set([0,255,0,255],(y*s.w+x)*4);
   }
   buildTile();
   return Array.from(tileCanvas.getContext('2d').getImageData(0,0,96,80).data);
  });
  assert.deepEqual(afterOutsideChange,expected,`${kind}: changing all excluded art must leave the actual browser tile identical`);
  const wait=page.waitForEvent('download');await page.locator('#downloadTile').click();
  const bytes=readFileSync(await(await wait).path());
  const decoded=await page.evaluate(async base64=>{
   const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0)),bitmap=await createImageBitmap(new Blob([bytes],{type:'image/png'}));
   const c=document.createElement('canvas');c.width=bitmap.width;c.height=bitmap.height;
   const ctx=c.getContext('2d');ctx.drawImage(bitmap,0,0);bitmap.close();
   return {w:c.width,h:c.height,pixels:Array.from(ctx.getImageData(0,0,c.width,c.height).data)};
  },bytes.toString('base64'));
  assert.deepEqual([decoded.w,decoded.h],[96,80]);
  assert.deepEqual(decoded.pixels,expected,`${kind}: actual delivered PNG must contain the validated tile pixels`);
 }
 const fullWait=page.waitForEvent('download');await page.locator('#download5000').click();
 const full=readFileSync(await(await fullWait).path());
 const large=await page.evaluate(async base64=>{
  const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0)),bitmap=await createImageBitmap(new Blob([bytes],{type:'image/png'}));
  const c=document.createElement('canvas');c.width=bitmap.width;c.height=bitmap.height;
  const ctx=c.getContext('2d');ctx.drawImage(bitmap,0,0);bitmap.close();
  const pixels=ctx.getImageData(0,0,c.width,c.height).data;let magenta=0,green=0;
  for(let p=0;p<pixels.length;p+=4)if(pixels[p+3]){
   if(pixels[p]>200&&pixels[p+2]>200&&pixels[p+1]<30)magenta++;
   if(pixels[p]<30&&pixels[p+1]>200&&pixels[p+2]<30)green++;
  }
  return {w:c.width,h:c.height,magenta,green};
 },full.toString('base64'));
 assert.deepEqual(large,{w:5000,h:5000,magenta:0,green:0},'The complete repeat export must exclude both original and changed outside artwork');
 const guarded=await page.evaluate(()=>{
  const s=state.source,c=state.crop;
  for(let y=0;y<c.h;y++)for(let x=0;x<c.w;x++)s.pixels.set(x<10&&y>20&&y<60?[80,65,50,255]:[250,242,233,255],((c.y+y)*s.w+c.x+x)*4);
  buildTile();
  return {rows:state.blendWarnings.rows,pass:state.seamReport.pass,text:document.querySelector('#seamCheck').textContent};
 });
 assert.ok(guarded.rows>0);
 assert.equal(guarded.pass,false,'Leaving a mismatched motif unblended must not be reported as a clean repair');
 assert.match(guarded.text,/left unchanged to avoid smearing/);
 await page.locator('#readyMode').click();
 await page.waitForFunction(()=>!state.busy&&state.mode==='ready');
 assert.equal(await page.evaluate(()=>Object.hasOwn(state.seamReport,'protectedEdges')),false,'The repair warning must not leak into original-preserving mode');
 const readyWait=page.waitForEvent('download');await page.locator('#downloadTile').click();
 assert.deepEqual(readFileSync(await(await readyWait).path()),original,'Already seamless must still return the original file byte for byte');
 assert.deepEqual(errors,[]);
 console.log('PASS crop-contained blend: paper, fabric and alpha pixel invariance, actual tile PNGs, 5000px PNG, original-preserving ready mode');
}finally{await browser.close();}
