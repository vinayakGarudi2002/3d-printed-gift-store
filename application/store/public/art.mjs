import {colors,fonts,products} from './catalog.mjs'
export const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let serial=0
export function art(id,opts={}){
 const uid='art'+serial++, {name='Riya',color='Berry',font='Bold'}=opts
 const ink=colors[color], label=esc(name||'Name')
 const word=(y,size,c)=>`<text x="0" y="${y}" text-anchor="middle" fill="${c}" font-family="${fonts[font]}" font-weight="bold" font-size="${Math.min(size,178/Math.max(1,name.length)*1.45)}">${label}</text>`
 const lamp=`<ellipse cy="93" rx="113" ry="12" fill="#582119" opacity=".17"/>
 <rect x="-98" y="52" width="196" height="42" rx="13" fill="url(#${uid}wood)"/>
 <rect x="-98" y="47" width="196" height="18" rx="9" fill="#f2bf84"/><rect x="-84" y="51" width="168" height="7" rx="4" fill="#98552e"/>
 <path d="M-80 54V-19a80 80 0 0 1 160 0V54Z" fill="#fff8da" stroke="#fff" stroke-width="5"/>
 <path d="M-74 48V-19a74 74 0 0 1 148 0V48Z" fill="none" stroke="#efc980" stroke-width="2"/>
 <g fill="#d59746"><path d="M0 -74Q1 -56 14 -55Q1 -54 0 -36Q-1 -54 -14 -55Q-1 -56 0 -74"/><circle cx="-30" cy="-44" r="3"/><circle cx="32" cy="-48" r="3"/></g>
 <g transform="scale(.79 1)">${word(20,51,ink)}</g>`
 const tag=`<g transform="rotate(-12)"><circle cx="-96" cy="-38" r="31" fill="none" stroke="#aa7131" stroke-width="8"/><circle cx="-96" cy="-40" r="31" fill="none" stroke="#ffe3a1" stroke-width="5"/>
 <rect x="-114" y="-8" width="238" height="76" rx="35" fill="#532237"/><rect x="-114" y="-15" width="238" height="76" rx="35" fill="${ink}"/>
 <circle cx="-95" cy="12" r="8" fill="#efc68a"/><path d="M-96 12V-26" stroke="#cc9045" stroke-width="7"/>
 <g transform="translate(13 0)">${word(43,54,'#a07b66')}${word(39,54,'#fff5e5')}</g></g>`
 const desk=`<rect x="-119" y="25" width="238" height="24" rx="9" fill="url(#${uid}wood)"/>${word(31,76,'#582119')}${word(26,76,ink)}`
 const book=`<g transform="rotate(13)"><rect x="-70" y="-90" width="140" height="192" rx="9" fill="#184039"/><rect x="-67" y="-84" width="135" height="182" rx="8" fill="#fff5df"/><rect x="-70" y="-96" width="140" height="187" rx="9" fill="#32685c"/><path d="M-59 -94V90M49 -95V90" stroke="#1c4946" stroke-width="5"/><text y="-15" text-anchor="middle" fill="#ffe9aa" font-family="Georgia" font-size="20">Notes</text></g>`
 const box=`<g transform="rotate(-7)"><rect x="-96" y="-46" width="192" height="133" rx="6" fill="#cd8567"/><rect x="-100" y="-55" width="200" height="126" rx="6" fill="#ffbe9f"/>
 <path d="M0 -55V71M-100 8H100" stroke="#9d2752" stroke-width="24"/><path d="M0 7Q-64 -58 -53 -11Q-47 12 0 7Q64 -58 53 -11Q47 12 0 7" stroke="#b93c62" stroke-width="10" fill="none"/></g>`
 const card=`<g transform="rotate(-10)"><rect x="-98" y="-69" width="196" height="143" rx="4" fill="#b54f69"/><rect x="-90" y="-78" width="196" height="143" fill="#fff9eb"/><text text-anchor="middle" y="-8" fill="#a21b48" font-size="40">♥</text><text text-anchor="middle" y="26" fill="#a21b48" font-family="Georgia" font-size="24">For you</text></g>`
 const pieces={lamp,tag,desk,book,box,card,
 glow:`<g transform="translate(64 -10) scale(.67)">${box}</g><g transform="translate(-42 -3) scale(.89)">${lamp}</g><g transform="translate(52 56) scale(.53)">${tag}</g>`,
 office:`<g transform="translate(33 -13) scale(.82)">${book}</g><g transform="translate(-35 20) scale(.75)">${desk}</g><g transform="translate(50 62) scale(.49)">${tag}</g>`}
 return `<svg viewBox="-150 -120 300 240" role="img" aria-label="${products[id]?.[0]||'Gift set'} preview, ${label}, ${font}, ${color}"><defs><linearGradient id="${uid}wood"><stop stop-color="#ab5a30"/><stop offset=".45" stop-color="#eaa965"/><stop offset="1" stop-color="#99522a"/></linearGradient></defs>${pieces[id]}</svg>`
}
