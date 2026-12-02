import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const browser=await chromium.launch({executablePath:process.env.PF_CHROME||undefined,headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:390,height:844},acceptDownloads:true});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.route('**/api/auto-seamless-listing',r=>r.fulfill({status:503,contentType:'application/json',body:'{"error":"Offline complete-repeat regression"}'}));
try{
 await page.goto('http://127.0.0.1:4185/auto-seamless/',{waitUntil:'load'});
 for(const alpha of [false,true]){
  const fixture=await page.evaluate(alpha=>{
   const c=document.createElement('canvas');c.width=c.height=1024;const ctx=c.getContext('2d');
   if(!alpha){ctx.fillStyle='#faf4e8';ctx.fillRect(0,0,1024,1024);}
   ctx.fillStyle='#146ebe';ctx.beginPath();ctx.arc(520,330,150,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#6e411e';ctx.beginPath();ctx.arc(540,720,65,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#a01496';ctx.fillRect(0,600,210,160);
   return c.toDataURL('image/png').split(',')[1];
  },alpha);
  const original=Buffer.from(fixture,'base64');
  await page.locator('#upload').setInputFiles({name:`complete-motifs-${alpha}.png`,mimeType:'image/png',buffer:original});
  await page.waitForFunction(()=>!state.busy&&!!state.repairReport);
  const report=await page.evaluate(()=>{
   const ctx=tileCanvas.getContext('2d'),out=ctx.getImageData(0,0,tileCanvas.width,tileCanvas.height).data,s=state.source;
   const counts=buf=>{
    const n={blue:0,brown:0,fragment:0};
    for(let p=0;p<buf.length;p+=4)if(buf[p+3]===255){
     if(buf[p]===20&&buf[p+1]===110&&buf[p+2]===190)n.blue++;
     if(buf[p]===110&&buf[p+1]===65&&buf[p+2]===30)n.brown++;
     if(buf[p]===160&&buf[p+1]===20&&buf[p+2]===150)n.fragment++;
    }
    return n;
   };
   return {kind:state.repairReport.kind,failed:state.repairReport.failed,pass:state.seamReport.pass,w:tileCanvas.width,h:tileCanvas.height,source:counts(s.pixels),out:counts(out)};
  });
  assert.equal(report.kind,'motifs');assert.equal(report.failed,0);assert.equal(report.pass,true);
  assert.equal(report.out.blue,report.source.blue,'The complete large motif must survive, not only its middle');
  assert.equal(report.out.brown,report.source.brown,'The complete secondary motif must survive');
  assert.equal(report.out.fragment,0,'The partial neighbouring motif must not appear anywhere in the repeat');
  const wait=page.waitForEvent('download');await page.locator('#downloadTile').click();const file=await(await wait).path();
  const decoded=await page.evaluate(async base64=>{
   const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0)),bmp=await createImageBitmap(new Blob([bytes],{type:'image/png'}));
   const c=document.createElement('canvas');c.width=bmp.width;c.height=bmp.height;const ctx=c.getContext('2d');ctx.drawImage(bmp,0,0);bmp.close();
   const p=ctx.getImageData(0,0,c.width,c.height).data,pixel=(x,y)=>Array.from(p.subarray((y*c.width+x)*4,(y*c.width+x+1)*4));
   let matching=true,fragments=0;
   for(let y=0;y<c.height;y++)if(JSON.stringify(pixel(0,y))!==JSON.stringify(pixel(c.width-1,y)))matching=false;
   for(let x=0;x<c.width;x++)if(JSON.stringify(pixel(x,0))!==JSON.stringify(pixel(x,c.height-1)))matching=false;
   for(let i=0;i<p.length;i+=4)if(p[i]===160&&p[i+1]===20&&p[i+2]===150&&p[i+3])fragments++;
   return {w:c.width,h:c.height,matching,fragments};
  },readFileSync(file).toString('base64'));
  assert.deepEqual(decoded,{w:report.w,h:report.h,matching:true,fragments:0});
  console.log('PASS downloaded complete-motif tile: whole artwork, no cut fragment, exact matching edges');
 }
 const fabric=Buffer.from(await page.evaluate(()=>{
  const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d'),im=ctx.createImageData(512,512);
  for(let y=0;y<512;y++)for(let x=0;x<512;x++){
   const v=110+Math.round(35*Math.sin(x*.11)+20*Math.cos(y*.13)),p=(y*512+x)*4;im.data.set([v,v+20,v-15,255],p);
  }
  ctx.putImageData(im,0,0);return c.toDataURL('image/png').split(',')[1];
 }),'base64');
 await page.locator('#upload').setInputFiles({name:'continuous-fabric.png',mimeType:'image/png',buffer:fabric});
 await page.waitForFunction(()=>!state.busy&&!!state.repairReport);
 for(const blend of [1,5,16]){
  await page.locator('#blend').evaluate((el,value)=>{el.value=String(value);el.dispatchEvent(new Event('input',{bubbles:true}));},blend);
  const report=await page.evaluate(()=>({kind:state.repairReport.kind,crop:state.crop,source:{w:state.source.w,h:state.source.h},flags:state.blendWarnings,lr:state.seamReport.leftRight.suspicious,tb:state.seamReport.topBottom.suspicious}));
  assert.equal(report.kind,'texture');assert.equal(report.flags,null);assert.equal(report.lr,false);assert.equal(report.tb,false);
  assert.ok(report.crop.x>=0&&report.crop.y>=0&&report.crop.x+report.crop.w<=report.source.w&&report.crop.y+report.crop.h<=report.source.h,'The outline must include the complete blend support at every slider setting');
 }
 await page.locator('#readyMode').click();await page.waitForFunction(()=>!state.busy&&state.mode==='ready');
 const originalWait=page.waitForEvent('download');await page.locator('#downloadTile').click();
 assert.deepEqual(readFileSync(await(await originalWait).path()),fabric);
 assert.deepEqual(errors,[]);
 console.log('PASS automatic whole-motif and fabric repair: complete objects, removed fragments, alpha, native PNGs, full sampling outline and original preservation');
}finally{await browser.close();}
