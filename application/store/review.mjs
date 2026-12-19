import assert from 'node:assert/strict'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright-core')
process.env.ORDER_DIR=mkdtempSync(join(tmpdir(),'dearly-test-'))
for(const k of ['RAZORPAY_KEY_ID','RAZORPAY_KEY_SECRET','WEBHOOK_SECRET'])delete process.env[k]
const {server,quote}=await import('./server.mjs')
const contact={recipient:'Test User',phone:'9999999999',address:'Test Road, Mumbai',pin:'400001',reminder:''}
const q={contact,consent:true,items:Array(5).fill({id:'box'}),total:1245}
assert.equal(quote(q).amount,1245)
assert.throws(()=>quote({...q,total:1}))
assert.throws(()=>quote({...q,total:996,items:q.items.slice(1)}))
assert.throws(()=>quote({...q,total:1054,items:[...Array(5).fill({id:'book'}),{id:'card'}]}))
await new Promise(r=>server.listen(0,'127.0.0.1',r))
let browser
try{
 browser=await chromium.launch({channel:'msedge',headless:true})
 const p=await browser.newPage()
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(4000)
 const visit='http://127.0.0.1:'+server.address().port
 const click=s=>p.locator(s).first().click()
 const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow '+p.url())
 await p.goto(visit)
 await p.waitForSelector('.hero')
 for(const width of [1280,768,390,320]){
   await p.setViewportSize({width,height:740})
   await fit()
   if(process.env.SHOTS)await p.screenshot({path:join(tmpdir(),'gift'+width+'.png')})
 }
 await click('[href="#product/tag"]')
 await p.fill('[name=gift]','Ananya')
 await click('[data-color=Navy]')
 await click('main form button:not([type])')
 await p.waitForSelector('.item')
 await fit()
 assert(await p.isDisabled('main button:disabled'))
 await p.reload()
 await p.getByText(/Ananya · Bold · Navy/).waitFor()
 await click('[href="#edit/0"]')
 await p.fill('[name=gift]','Mira')
 await click('main form button:not([type])')
 await p.getByText(/Mira · Bold · Navy/).waitFor()
 await click('[data-remove]')
 await click('main a.btn')
 await click('[href="#product/glow"]')
 await fit()
 await click('main form button:not([type])')
 await click('[href="#checkout"]')
 await fit()
 for (const [k,v] of Object.entries({...contact,pin:'110001'}))if(v)await p.fill('[name='+k+']',v)
 await p.check('[name=consent]')
 await click('#pay')
 await p.getByText(/Use a Maharashtra/).waitFor()
 await p.fill('[name=pin]','400001')
 await click('#pay')
 await click('[value=fail]')
 await p.getByText(/Payment failed/).waitFor()
 const pending=await p.locator('#last').getAttribute('href')
 await click('#pay')
 await click('[value=confirm]')
 await p.getByText('Order confirmed').waitFor()
 assert(p.url().endsWith(pending))
 await fit()
 await p.reload()
 await p.getByText('Order confirmed').waitFor()
 assert.equal(await p.locator('#bag').textContent(),'Bundle (0)')
 assert.deepEqual(errors,[])
 console.log('Passed pricing checks, responsive layouts, edit, reload, removal, PIN rejection, failed payment, retry and receipt.')
}finally{await browser?.close();server.close()}
