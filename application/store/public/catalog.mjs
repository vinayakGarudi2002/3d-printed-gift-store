export const products = {
  lamp: ['Glow lamp',799,'Personalised LED light'],
  tag: ['Name keyring',99,'Raised lettering'],
  desk: ['Desk nameplate',699,'Freestanding letters'],
  book: ['Pocket journal',199,'Lined pages'],
  box: ['Gift box',249,'Ribbon wrapped'],
  card: ['Greeting card',59,'Blank inside']
}
export const sets = {
  glow: ['The glow set',['lamp','tag','box']],
  office: ['The desk set',['desk','book','tag','card']]
}
export const colors = {Berry:'#8a1c4a', Navy:'#1f4e79', Amber:'#a3560c', Black:'#252229'}
export const fonts = {Bold:'Arial, sans-serif',Classic:'Georgia, serif',Script:'"Segoe Script", cursive'}
export const custom = id => ['lamp','tag','desk'].includes(id)
export const minimum = 999
export const namePattern = /^[\p{L}][\p{L}\p{M} .'-]{0,9}$/u
export function validate(items) {
  if (!Array.isArray(items) || !items.length || items.length>20) throw Error('Choose 1 to 20 items.')
  return items.map(({id,name,color,font})=>{
    if(!Object.hasOwn(products,id)) throw Error('Unknown product.')
    if(!custom(id)) return {id}
    if(typeof name!=='string'||!namePattern.test(name)||name.trim()!==name||
       typeof font!=='string'||!Object.hasOwn(fonts,font)||typeof color!=='string'||!Object.hasOwn(colors,color))
      throw Error('Check your personalisation.')
    return {id,name,color,font}
  })
}
export const total = items => items.reduce((sum,{id})=>sum+products[id][1],0)
