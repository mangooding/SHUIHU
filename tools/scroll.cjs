// From the repository root, with Playwright and Chrome installed.
const {chromium}=require('playwright'), {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-sync']});
 try{
   const page=await browser.newPage();
   page.on('pageerror',e=>console.error(e.message));
   await page.goto(pathToFileURL(path.resolve('index.html')).href);
   const out=await page.evaluate(async()=>{
     await document.fonts.ready;
     return Roll.print()
   });
   if(!out.startsWith('data:image/jpeg;base64,'))throw Error('合影导出失败');
   const bytes=Buffer.from(out.split(',')[1],'base64');
   fs.writeFileSync('art/scroll.jpg',bytes);console.log('合影已生成',bytes.length);
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
