import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
const live=process.argv[2];
const server=live?null:spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4173','--strictPort'],{stdio:'inherit'});
const url=live||'http://127.0.0.1:4173/hellbreach/';
let browser;
try{
 let response;
 for(let i=0;i<30;i++){try{response=await fetch(url,{cache:'no-store'});if(response.ok)break}catch{}await new Promise(r=>setTimeout(r,1000))}
 assert.ok(response?.ok,'Website must return HTTP 200');
 const html=await response.text();
 assert.ok(html.includes('data-build="hellbreach-0.3.1"'),'Expected compiled self-contained build, not source HTML');
 browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1100,height:700}});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 // Exercise the real start button and keyboard/mouse fallback even on
 // headless systems that disallow native pointer lock.
 await page.addInitScript(()=>{HTMLCanvasElement.prototype.requestPointerLock=function(){return Promise.reject(new Error('Pointer lock disabled for fallback smoke test'))}});
 await page.goto(url,{waitUntil:'load',timeout:60000});
 await page.waitForFunction(()=>document.documentElement.dataset.gameReady==='true',{},{timeout:60000});
 assert.equal(await page.locator('#game').evaluate(e=>getComputedStyle(e).display),'block');
 assert.equal(await page.locator('#start').isEnabled(),true);
 await page.locator('#start').click();
 await page.waitForFunction(()=>document.getElementById('overlay').hidden);
 const before=Number((await page.locator('#ammo').textContent()).split('/')[0]);assert.ok(before>0);
 await page.keyboard.press('f');
 await page.waitForFunction(n=>Number(document.getElementById('ammo').textContent.split('/')[0])<n,before,{timeout:10000});
 const after=Number((await page.locator('#ammo').textContent()).split('/')[0]);
 await page.mouse.click(550,350);
 await page.waitForFunction(n=>Number(document.getElementById('ammo').textContent.split('/')[0])<n,after,{timeout:10000});
 assert.deepEqual(errors,[]);
 console.log('Browser smoke passed: compiled assets, engine startup, Enter Facility, keyboard fire, mouse fire and ammo reduction.');
}finally{await browser?.close();server?.kill()}
