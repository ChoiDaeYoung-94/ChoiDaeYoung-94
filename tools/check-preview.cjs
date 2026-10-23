const fs=require('fs');
const path=require('path');
const {pathToFileURL}=require('url');
const {chromium}=require('playwright');
(async()=>{
  const root=path.resolve(__dirname,'..');
  const browser=await chromium.launch({headless:true, channel: process.env.QUADD_BROWSER_CHANNEL || 'msedge'});
  try {
    const page=await browser.newPage({viewport:{width:1440,height:1100},deviceScaleFactor:1});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(pathToFileURL(path.join(root,'brand/intro-preview.html')).href);
    await page.waitForFunction(()=>document.querySelector('video').readyState>=2);
    const meta=await page.locator('video').evaluate(v=>({duration:v.duration,width:v.videoWidth,height:v.videoHeight}));
    if(meta.width!==1920 || meta.height!==1080 || meta.duration<3.3) throw new Error(JSON.stringify(meta));
    await page.locator('video').evaluate(v=>{v.muted=true;return v.play()});
    await page.waitForFunction(()=>document.querySelector('video').currentTime>.7);
    await page.waitForFunction(()=>document.querySelector('video').ended);
    await page.locator('video').evaluate(v=>new Promise(resolve=>{v.pause();v.addEventListener('seeked',resolve,{once:true});v.currentTime=2;}));
    fs.mkdirSync(path.join(root,'_verification'),{recursive:true});
    await page.screenshot({path:path.join(root,'_verification/intro-desktop.png'),fullPage:true});
    await page.setViewportSize({width:390,height:844});
    if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) throw new Error('Mobile horizontal overflow');
    await page.screenshot({path:path.join(root,'_verification/intro-mobile.png'),fullPage:true});
    if(errors.length) throw new Error(errors.join('\n'));
    console.log(JSON.stringify({pass:true,metadata:meta,playback:'advanced and ended',mobile:'no overflow',pageErrors:errors}));
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
