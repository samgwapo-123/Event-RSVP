import {promisify} from 'node:util'
import {preview} from 'vite'
import {execFile} from 'node:child_process'
const server=await preview({preview:{host:'127.0.0.1',port:5193,strictPort:true}})
const url='http://127.0.0.1:5193'
mkdirSync('qa/shots',{recursive:true})
if(process.argv.includes('--cli')){
 const cli=(...args)=>promisify(execFile)(process.execPath,['node_modules/@playwright/cli/playwright-cli.js','-s=debut',...args],{stdio:'inherit'})
 await cli('open',url,'--browser=chrome')
 await cli('screenshot','--filename=qa/shots/first.png')
 await cli('close')
}
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
const browser=await chromium.launch({channel:'chrome'})
try{
for(const [width,height] of [[390,844],[1440,900],[360,740],[430,932],[768,1024],[1024,768],[1280,720],[1920,1080]]){
 const animated=width===1440||width===390
 const page=await browser.newPage({viewport:{width,height}, reducedMotion:animated?'no-preference':'reduce'})
 page.setDefaultTimeout(8000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const snap=(name,fullPage=false)=>page.screenshot({path:'qa/shots/'+name+width+'.jpg',quality:85,fullPage})
 const click=name=>page.getByRole('button',{name,exact:true}).click()
 const check=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth))
 await page.goto(url)
 await page.evaluate(()=>document.fonts.ready)
 await check()
 await snap('cover')
 assert(await page.locator('.cover').evaluate(el=>el.scrollHeight<=innerHeight+1))
 if(animated){
  await click('Play music')
  await click('Stop music')
  await page.evaluate(()=>{window.framesSeen=[];function count(t){window.framesSeen.push(t);if(document.querySelector('.cover'))requestAnimationFrame(count)}requestAnimationFrame(count)})
 }
 await page.locator('.opener').focus()
 await page.keyboard.press('Enter')
 if(animated) {await page.waitForTimeout(1270);await snap('motion')}
 await page.locator('.cover').waitFor({state:'detached'})
 if(animated)console.log(width,'animation frames including screenshot',await page.evaluate(()=>window.framesSeen.length))
 await page.evaluate(()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()})))
 if(animated)await page.waitForTimeout(1100)
 await check()
 assert.equal(await page.locator('#details + .attire + .gallery + .reply + footer').count(),1)
 await snap('inside',true)
 if(width===1024)await page.locator('.reply').screenshot({path:'qa/shots/reply.jpg'})
 if(width===390) {
  await page.locator('.intro a').click()
  await page.waitForTimeout(1100)
  assert(page.url().endsWith('#details'))
 }
 
 await page.locator('.prints button').first().click()
 await click('Next portrait')
 await page.keyboard.press('ArrowLeft')
 assert.equal(await page.locator('dialog small').textContent(),'1 / 4')
 await page.keyboard.press('Escape')
 await click('Confirm RSVP')
 assert.equal(await page.locator('form:invalid').count(),1)
 await page.getByLabel('Your name').fill('  ')
 await page.getByRole('radio').last().check()
 await click('Confirm RSVP')
 await page.getByRole('alert').waitFor()
 await page.getByLabel('Your name').fill('Lou')
 await click('Confirm RSVP')
 await page.getByText(/Unable to attend/).waitFor()
 await click('Edit reply')
 await page.getByRole('radio').first().check()
 await click('Confirm RSVP')
 await page.getByText(/Attending/).waitFor()
 await click('Return to the envelope')
 await page.locator('.cover').waitFor()
 assert.deepEqual(errors,[])
 console.log(width,'passed')
 await page.close()
}
}finally{await browser.close();await server.close()}

