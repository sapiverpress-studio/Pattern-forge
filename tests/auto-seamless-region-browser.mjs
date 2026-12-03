import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.PF_CHROME||undefined,headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:390,height:844},acceptDownloads:true});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.route('**/api/auto-seamless-listing',r=>r.fulfill({status:503,contentType:'application/json',body:'{"error":"Offline regression"}'}));
try{
 await page.goto('http://127.0.0.1:4185/auto-seamless/',{waitUntil:'load'});
 const bytes=Buffer.from(await page.evaluate(()=>{
  const c=document.createElement('canvas');c.width=c.height=1200;const ctx=c.getContext('2d');
  ctx.fillStyle='#f9f0e3';ctx.fillRect(0,0,1200,1200);
  for(let y=0;y<1200;y+=200)for(let x=0;x<1200;x+=200){
   ctx.fillStyle='#dc7091';ctx.beginPath();ctx.arc(x+60,y+50,28,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#3c6e32';ctx.beginPath();ctx.arc(x+150,y+150,25,0,Math.PI*2);ctx.fill();
  }
  return c.toDataURL('image/png').split(',')[1];
 }),'base64');
 await page.locator('#upload').setInputFiles({name:'regular-motifs.png',mimeType:'image/png',buffer:bytes});
 await page.waitForFunction(()=>!state.busy&&!!state.repairReport);
 const r=await page.evaluate(()=>{
  const c=state.crop,src=state.source,out=tileCanvas.getContext('2d').getImageData(0,0,c.w,c.h).data;
  let changed=0;for(let y=1;y<c.h-1;y++)for(let x=1;x<c.w-1;x++)for(let j=0;j<4;j++)if(out[(y*c.w+x)*4+j]!==src.pixels[((c.y+y)*src.w+c.x+x)*4+j])changed++;
  return {kind:state.repairReport.kind,changed,edge:state.seamReport.leftRight.suspicious||state.seamReport.topBottom.suspicious};
 });
 assert.deepEqual(r,{kind:'region',changed:0,edge:false});
 await page.locator('#commercialReviewConfirmed').check();
 await page.evaluate(()=>{window.PatternForgeRegion.select=()=>({kind:'no-match'});});
 await page.locator('#redetect').click();await page.waitForFunction(()=>!state.busy&&!state.tile);
 assert.equal(await page.locator('#downloadTile').isDisabled(),true);
 assert.equal(await page.locator('#download5000').isDisabled(),true);
 assert.equal(await page.locator('#downloadCommercial').isDisabled(),true);
 assert.equal(await page.locator('#commercialReviewConfirmed').isChecked(),false);
 assert.equal(await page.locator('#scoreFact').textContent(),'No compatible crop');
 assert.deepEqual(errors,[]);
 console.log('PASS native complete motif region; rejection clears stale export and approval');
}finally{await browser.close();}
