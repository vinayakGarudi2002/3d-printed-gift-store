import http from 'node:http'
import {readFileSync,writeFileSync,renameSync,mkdirSync,existsSync} from 'node:fs'
import {randomUUID,createHmac,timingSafeEqual} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
import {validate,minimum,total} from './public/catalog.mjs'

const {RAZORPAY_KEY_ID:key,RAZORPAY_KEY_SECRET:secret,WEBHOOK_SECRET:webhook}=process.env
if ((key||secret||webhook) && (!key?.startsWith('rzp_test_')||!secret||!webhook))
  throw Error('Provide all three test credentials. Live payments disabled for illustrative prices.')
const mode=key?'sandbox':'demo'
const dir=join(process.env.ORDER_DIR||fileURLToPath(new URL('./orders',import.meta.url)),mode)
mkdirSync(dir,{recursive:true,mode:0o700})
const pathFor=id=>join(dir,id+'.json')
const read=id=>JSON.parse(readFileSync(pathFor(id),'utf8'))
function save(order){
  const path=pathFor(order.id)
  writeFileSync(path+'.tmp',JSON.stringify(order),{mode:0o600})
  renameSync(path+'.tmp',path)
}
function check(ok,message='Invalid request'){
  if(!ok) throw Object.assign(Error(message),{public:true})
}
const uuid=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/
export function quote(data){
  let items
  try { items=validate(data.items) } catch { check(false,'Check your bundle and personalisation.') }
  const amount=total(items)
  check(amount>=minimum && amount===data.total,'Review the updated bundle total.')
  // Illustrative direct costs stay server-side.
  const costs={lamp:180,tag:10,desk:165,book:85,card:15,box:90}
  check(amount-items.reduce((s,i)=>s+costs[i.id],150)-Math.ceil(amount*.02)>=500,
    'This combination needs another item. Try adding a lamp or nameplate.')
  const {recipient,phone,address,pin,reminder}=data.contact
  check([recipient,phone,address,pin,reminder].every(v=>typeof v==='string'&&v.length<=250))
  check(recipient.trim().length>=2 && address.trim().length>=8 && /^[6-9]\d{9}$/.test(phone),'Check name, address and mobile number.')
  check(/^(40[0-2]|41[0-6]|4[34]\d)\d{3}$/.test(pin),'Use a Maharashtra PIN for this demo.')
  if(reminder){
    const d=new Date(reminder+'T00:00Z')
    check(Number.isFinite(+d)&&d.toISOString().slice(0,10)===reminder,'Check your reminder date.')
  }
  check(data.consent===true,'Confirm the test order terms.')
  return {items,amount,contact:{recipient,phone,address,pin,reminder}}
}
function verify(raw,sig,s){
  const digest=createHmac('sha256',s).update(raw).digest()
  check(typeof sig==='string'&&/^[a-f0-9]{64}$/.test(sig)&&timingSafeEqual(digest,Buffer.from(sig,'hex')))
}
async function razor(endpoint,body){
  const res=await fetch('https://api.razorpay.com/v1/'+endpoint,{
    method:body?'POST':'GET',signal:AbortSignal.timeout(12000),
    headers:{Authorization:'Basic '+Buffer.from(key+':'+secret).toString('base64'),'Content-Type':'application/json'},
    body:body?JSON.stringify(body):undefined
  })
  if(!res.ok) throw Error('Gateway unavailable')
  return res.json()
}
function capture(o,p){
  check(p.order_id===o.gateway && p.currency==='INR' && p.amount===o.amount*100)
  if(p.status==='captured' && !o.paid){o.paid=true;o.payment=p.id;save(o)}
}
const creating=new Set()
export const server=http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('X-Frame-Options','DENY')
  function send(data,status=200,type='application/json'){
    res.writeHead(status,{'Content-Type':type+'; charset=utf-8'})
    res.end(type==='application/json'?JSON.stringify(data):data)
  }
  try{
    const url=req.url.split('?')[0]
    if(req.method==='GET'){
      if(url==='/config')return send({mode,key})
      const file=url==='/'?'/index.html':url
      if(!['/index.html','/style.css','/app.mjs','/catalog.mjs','/art.mjs'].includes(file)) return send({},404)
      return send(readFileSync(new URL('./public'+file,import.meta.url)),200,
        file.endsWith('html')?'text/html':file.endsWith('css')?'text/css':'text/javascript')
    }
    check(req.method==='POST'&&req.headers['content-type']?.split(';')[0]==='application/json')
    let raw=''
    req.setEncoding('utf8')
    for await(const chunk of req){ raw+=chunk;check(raw.length<=32000) }
    const body=JSON.parse(raw)
    if(url==='/webhook'&&key){
      verify(raw,req.headers['x-razorpay-signature'],webhook)
      if(body.event==='payment.captured'){
        const p=body.payload.payment.entity
        const id=p.notes?.gift
        if(uuid.test(id))capture(read(id),p)
      }
      return send({ok:true})
    }
    const {id}=body
    check(typeof id==='string'&&uuid.test(id))
    if(url==='/checkout'){
      const q=quote(body)
      if(!existsSync(pathFor(id))){
        check(!creating.has(id),'Already processing. Try again shortly.')
        creating.add(id)
        try{
          const gateway=key?(await razor('orders',{amount:q.amount*100,currency:'INR',receipt:id,notes:{gift:id}})).id:null
          save({id,...q,gateway,paid:false,created:new Date().toISOString()})
        }finally{creating.delete(id)}
      }
      const prior=read(id)
      check(JSON.stringify(prior.items)===JSON.stringify(q.items)&&JSON.stringify(prior.contact)===JSON.stringify(q.contact),'Start a fresh checkout for changed details.')
    }
    check(existsSync(pathFor(id)),'Test order not found.')
    let o=read(id)
    if(url==='/simulate'&&!key){o.paid=true;save(o)}
    else if(url==='/verify'&&key){
      const pid=body.razorpay_payment_id
      check(/^pay_[a-zA-Z0-9]+$/.test(pid))
      verify(o.gateway+'|'+pid,body.razorpay_signature,secret)
      const p=await razor('payments/'+pid)
      o=read(id)
      capture(o,p)
    }else check(['/checkout','/status'].includes(url))
    send({id,amount:o.amount,items:o.items,gateway:o.gateway,paid:o.paid})
  }catch(e){send({error:e.public?e.message:'Unable to complete the request. Check order status before retrying.'},e.public?400:503)}
})
if(process.argv[1]===fileURLToPath(import.meta.url))
  server.listen(Number(process.env.PORT||4173),process.env.HOST||'127.0.0.1',()=>console.log('Gift store on port '+server.address().port))
