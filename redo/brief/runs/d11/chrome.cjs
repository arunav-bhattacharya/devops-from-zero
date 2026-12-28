const {chromium}=require('playwright-core');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--host-resolver-rules=MAP pay.citypower.example 127.0.0.1:20110']});
 console.log('Chrome',b.version());
 const p=await (await b.newContext({viewport:{width:900,height:800}})).newPage();
 const show=async u=>{let e='';try{await p.goto(u,{timeout:15000})}catch(x){e=x.message.split('\n')[0]}
  await p.waitForTimeout(800);console.log('==',u,'\n',e);
  await p.evaluate(()=>document.querySelector('#details-button')?.click()).catch(()=>{});
  await p.waitForTimeout(500);console.log(await p.evaluate(()=>document.body.innerText).catch(x=>x.message))};
 for(const u of process.argv.slice(2))await show(u)
 await b.close()})();
