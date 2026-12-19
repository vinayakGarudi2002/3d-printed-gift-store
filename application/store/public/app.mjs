import {products,sets,custom,fonts,colors,minimum,total,validate,namePattern} from './catalog.mjs'
import {art,esc} from './art.mjs'
const $=s=>document.querySelector(s), main=$('main')
const config=await fetch('/config').then(r=>r.json())
const key='dearly-'+config.mode
let items=[], profile={name:'Riya',font:'Bold',color:'Berry'}, filter='Everyone'
try{
 const saved=JSON.parse(localStorage.getItem(key))
 if(saved?.items?.length)items=validate(saved.items)
 if(saved?.profile)profile=validate([{...saved.profile,id:'lamp'}])[0]
}catch{}
const price=n=>'₹'+n.toLocaleString('en-IN')
const sum=()=>total(items)
const gap=()=>Math.max(0,minimum-sum())
const save=()=>localStorage.setItem(key,JSON.stringify({items,profile}))
let timer
function notice(text){
 $('#status').textContent=text
 clearTimeout(timer)
 timer=setTimeout(()=>$('#status').textContent='',4800)
}
async function api(path,data){
 const res=await fetch('/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 const result=await res.json()
 if(!res.ok)throw Error(result.error)
 return result
}
const link=(id,label)=>'<a class="btn" href="#'+id+'">'+label+'</a>'
const back=(id,label)=>'<a href="#'+id+'">← '+label+'</a>'
const info='Delivery included within Maharashtra · 5–10 business days'
function header(){
 $('#bag').textContent='Bundle ('+items.length+')'
 const id=localStorage.getItem(key+'order')
 $('#last').hidden=!id
 $('#last').href='#order/'+id
}
function chips(values,prop,selected){
 return '<div class="chips">'+Object.keys(values).map(v=>`<button type="button" data-${prop}="${v}" aria-pressed="${selected===v}">${prop==='color'?'<span class="dot" style="background:'+colors[v]+'"></span>':''}${v}</button>`).join('')+'</div>'
}
const audiences={Everyone:[],Friend:['tag','lamp'],Partner:['lamp','card'],Colleague:['desk','book']}
function tile(id){
 const [title,amount,desc]=products[id]||[]
 const set=sets[id]
 const copy=set?`<h3>${set[0]}</h3><p>${set[1].map(i=>products[i][0]).join(' · ')}</p><b>Personalise · ${price(total(set[1].map(id=>({id}))))} →</b>`:
 `<h3>${title}</h3><small>${desc}</small><b>${custom(id)?'Personalise':'Add'} · ${price(amount)}</b>`
 return `<a class="tile" href="#product/${id}"><div class="art">${art(id,profile)}</div>${set?'<div>'+copy+'</div>':copy}</a>`
}
function home(){
 main.innerHTML=`<section class="hero"><div><div class="kicker">3D printed in Mumbai</div><h1>A little more<br><em>personal.</em></h1><p>Put their name on a gift made just for them. Build a bundle from ₹999 with delivery included across Maharashtra.</p>${link('product/glow','Personalise the glow set →')}</div>${art('glow',profile)}</section>
 <h2>Ready-made bundles</h2><div class="sets">${Object.keys(sets).map(tile).join('')}</div>
 <h2>Build your own</h2><p>Who’s it for? We’ll show our picks first.</p>
 ${chips(audiences,'filter',filter)}<div class="grid"></div>
 ${items.length?`<div class="bar"><div><div><b>${items.length} in bundle · ${price(sum())}</b><small>${gap()?price(gap())+' to minimum':'Minimum reached'}</small></div>${link('bag','View bundle')}</div></div>`:''}`
 const sort=()=>{
   const preferred=audiences[filter]
   $('.grid').innerHTML=[...new Set([...preferred,...Object.keys(products)])].map(tile).join('')
 }
 sort()
 main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
   filter=b.dataset.filter
   main.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b))
   sort()
 })
}
function product(id,index){
 const editing=index!==undefined
 if(editing)id=items[index]?.id
 if(!Object.hasOwn(products,id)&&!Object.hasOwn(sets,id))return home()
 const group=sets[id]?.[1]||[id]
 const personal=group.some(custom)
 const choice={...(editing?items[index]:profile)}
 const amount=total(group.map(id=>({id})))
 main.innerHTML=`${editing?back('bag','Your bundle'):back('home','All gifts')}
 <div class="split"><div class="preview"></div><form class="panel">
 <div class="kicker">${group.length>1?'Starter bundle':'Build your bundle'}</div>
 <h1>${sets[id]?.[0]||products[id][0]}</h1>
 <p>${group.map(i=>products[i][0]+' · '+price(products[i][1])).join('<br>')}</p>
 ${personal?`<label>Name on the gift<input required name="gift" maxlength="10" value="${esc(choice.name)}" autocomplete="off"></label><small>Up to 10 characters. Check the spelling before adding.</small>
 <div>Lettering${chips(fonts,'font',choice.font)}</div><div>Colour${chips(colors,'color',choice.color)}</div>`:''}
 <button>${editing?'Save changes':'Add to bundle'} · ${price(amount)}</button><small>₹999 minimum · ${info}</small></form></div>`
 const preview=()=>$('.preview').innerHTML=art(id,choice)+(personal?'<small>Illustrative preview · '+choice.font+' · '+choice.color+'</small>':'')
 preview()
 if(personal){
  const input=$('[name=gift]')
  input.oninput=()=>{choice.name=input.value.trim();input.setCustomValidity('');preview()}
  for(const prop of ['font','color']){
   const buttons=main.querySelectorAll('[data-'+prop+']')
   buttons.forEach(b=>b.onclick=()=>{
    choice[prop]=b.dataset[prop]
    buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
    preview()
   })
  }
 }
 $('form').onsubmit=e=>{
  e.preventDefault()
  if(personal&&!namePattern.test(choice.name)){
    const el=$('[name=gift]')
    el.setCustomValidity('Start with a letter. Use up to 10 letters, spaces, dots, hyphens or apostrophes.')
    return el.reportValidity()
  }
  const next=[...items]
  next.splice(editing?Number(index):items.length,editing?1:0,...group.map(id=>custom(id)?{...choice,id}:{id}))
  try{items=validate(next)}catch(err){return notice(err.message)}
  if(personal) profile=choice
  save()
  location.hash='bag'
 }
}
function rows(list,editable=false){
 return list.map((i,n)=>`<div class="item">${art(i.id,i)}<div><b>${products[i.id][0]}</b>
 ${custom(i.id)?'<small>'+esc(i.name)+' · '+i.font+' · '+i.color+'</small>':''}
 ${editable?`<div>${custom(i.id)?'<a class="link" href="#edit/'+n+'">Edit</a>':''}<button class="link" data-remove="${n}">Remove</button></div>`:''}</div><b>${price(products[i.id][1])}</b></div>`).join('')
}
function summary(list){
 return `<div class="row"><p>Delivery</p><b>Included</b></div><div class="row"><h3>Total</h3><h3>${price(total(list))}</h3></div><small>2–4 business days to make, then 3–6 days in transit.</small>`
}
function bag(){
 main.innerHTML=back('home','Continue shopping')+'<h1>Your bundle</h1>'+(items.length?`
 <div class="split"><section>${rows(items,true)}</section><section class="panel"><h2>Order summary</h2>
 ${summary(items)}<progress aria-label="Bundle minimum" max="${minimum}" value="${Math.min(sum(),minimum)}"></progress>
 <b>${gap()?'Add '+price(gap())+' to reach ₹999':'₹999 minimum reached'}</b>
 ${gap()?'<button disabled>Checkout</button>'+link('home','Choose more gifts'):link('checkout','Guest checkout →')}
 <small>Maharashtra only · Prepaid</small></section></div>`:
 '<div class="panel"><p>Your bundle is empty.</p>'+link('home','Browse gifts')+'</div>')
 main.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{
  items.splice(Number(b.dataset.remove),1);save();header();bag();notice('Item removed. Total '+price(sum()))
 })
}
function checkout(){
 if(gap())return bag()
 main.innerHTML=`${back('bag','Your bundle')}<h1>Guest checkout</h1>
 <div class="split"><form class="panel" id="delivery"><h2>Delivery details</h2><p>Use fictional details only. Test orders are stored on the review server.</p>
 <label>Full name<input required name="recipient" minlength="2" maxlength="80" autocomplete="off"></label>
 <label>Mobile number<input required type="tel" name="phone" pattern="[6-9][0-9]{9}" title="10 digits starting with 6–9" maxlength="10" autocomplete="off"></label>
 <label>Address, city and state<textarea required name="address" minlength="8" maxlength="250" autocomplete="off"></textarea></label>
 <label>Maharashtra PIN<input name="pin" required inputmode="numeric" pattern="[0-9]{6}" maxlength="6"></label>
 <label>Birthday reminder (optional)<input name="reminder" type="date"></label><small>Saved with this test order. No message will be sent.</small>
 <label class="check"><input required type="checkbox" name="consent">I checked the spelling and understand this is a test order only.</label></form>
 <section class="panel"><h2>Review your gifts</h2>${rows(items)}${summary(items)}
 <div role="alert" class="error"></div><button id="pay" form="delivery">${config.mode==='demo'?'Test payment':'Razorpay test'} · ${price(sum())}</button></section></div>`
 let id=crypto.randomUUID()
 const form=$('#delivery')
 form.oninput=()=>{id=crypto.randomUUID();$('.error').textContent=''}
 form.onsubmit=async e=>{
  e.preventDefault()
  const data=Object.fromEntries(new FormData(form))
  const btn=$('#pay')
  btn.disabled=true
  const submitted=id
  try{
    const o=await api('checkout',{id:submitted,items,total:sum(),contact:data,consent:data.consent==='on'})
    localStorage.setItem(key+'order',submitted);header()
    if(id!==submitted||location.hash!=='#checkout')return
    if(o.paid)return finish(o)
    if(config.mode==='demo'){
      const d=$('dialog')
      $('#test').textContent=price(o.amount)+' · No money will move.'
      d.returnValue=''
      d.showModal()
      await new Promise(resolve=>d.onclose=resolve)
      if(d.returnValue==='confirm')finish(await api('simulate',{id:submitted}))
      else throw Error('Payment '+(d.returnValue==='fail'?'failed':'cancelled')+'. No charge. Your details are still here.')
    }else await sandbox(o)
  }catch(err){if($('.error')){$('.error').textContent=err.message;$('.error').scrollIntoView({block:'center'})}}
  finally{btn.disabled=false}
 }
}
function finish(o){
 if(o.paid && JSON.stringify(items)===JSON.stringify(o.items)){items=[];save()}
 location.hash='order/'+o.id
}
async function sandbox(o){
 if(!window.Razorpay)await new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='https://checkout.razorpay.com/v1/checkout.js'
  script.onload=resolve;script.onerror=()=>reject(Error('Could not load payment. Retry when connected.'))
  document.head.append(script)
 })
 await new Promise(resolve=>{
  new window.Razorpay({key:config.key,amount:o.amount*100,currency:'INR',order_id:o.gateway,name:'Dearly test',notes:{gift:o.id},
   modal:{ondismiss:()=>{finish(o);resolve()}},
   handler:async response=>{
    try{finish(await api('verify',{...response,id:o.id}))}catch{finish(o)}finally{resolve()}
   }}).open()
 })
}
async function order(id){
 main.innerHTML='<p>Checking order…</p>'
 try{
  const o=await api('status',{id})
  if(location.hash!=='#order/'+id)return
  main.innerHTML=`<div class="split"><section class="panel"><div class="kicker">Test order · ${esc(id.slice(0,8))}</div>
   <h1>${o.paid?'Order confirmed':'Payment pending'}</h1><p>${o.paid?'Test payment received. No physical order will ship.':'No payment confirmed. Check the status before retrying.'}</p>
   ${o.paid?link('home','Continue shopping'):'<button id="refresh">Check status</button>'+back('bag','Your bundle')}</section>
   <section class="panel">${rows(o.items)}${summary(o.items)}</section></div>`
  if($('#refresh'))$('#refresh').onclick=()=>order(id)
 }catch(err){main.innerHTML=back('home','Shop');notice(err.message)}
}
function render(){
 $('dialog').close('cancel')
 const [page,arg]=location.hash.slice(1).split('/')
 header()
 if(page==='product')product(arg)
 else if(page==='edit'&&/^\d+$/.test(arg))product(null,arg)
 else if(page==='bag')bag()
 else if(page==='checkout')checkout()
 else if(page==='order')order(arg)
 else home()
 main.focus();window.scrollTo(0,0)
}
window.onhashchange=render
render()
