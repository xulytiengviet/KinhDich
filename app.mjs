import {alphabet,hexagrams,analyze,decode,cast,luoshu,hetu} from './model.mjs'
import {labels} from './labels.mjs'
const el=id=>document.getElementById(id)
let lines=hexagrams[0].lines.slice()
function button(text,fn){
  const b=document.createElement('button')
  b.textContent=text
  b.onclick=fn
  return b
}
function selectHex(h){
  lines=h.lines.slice()
  render()
}
function describe(h){return h.id+' · '+h.name}
function render(note=''){
  const {matches,digits,code}=analyze(lines)
  const h=matches.length===1 ? matches[0] : null
  const printable=code.replaceAll(' ','␠')
  el('code').value=printable
  el('error').textContent=''
  el('pick').value=h ? h.id : ''
  el('lines').replaceChildren(...lines.map((x,i)=>{
    const title=['Âm','Trung gian','Dương'][x+1]
    const b=button('Hào '+(i+1)+' · '+title,()=>{
      lines[i]=x===1 ? -1 : x+1
      render()
    })
    b.className='line'
    const mark=document.createElement('span')
    mark.className='bar '+(x===-1?'yin':x===0?'middle':'')
    b.prepend(mark)
    return b
  }).reverse())
  const heading=document.createElement('h2')
  heading.textContent=h ? String.fromCodePoint(0x4dbf+h.id)+' '+describe(h) : matches.length+' quẻ tương thích'
  const description=document.createElement('p')
  description.textContent=h ? 'Nội '+h.inner+' · Ngoại '+h.outer+'. '+h.question : matches.map(describe).join(' / ')
  const coding=document.createElement('p')
  coding.textContent='Base27 '+printable+' · Chỉ số nội / ngoại '+digits.join(' / ')
  el('result').replaceChildren(heading,description,coding)
  if(h){
    const label=labels[h.id-1]
    const p=document.createElement('p')
    p.textContent='CVNSS4.0 · '+label.cvss+' ('+(label.verified?'đã đối chiếu ngược':'đọc ngược có sai khác')+')'
    el('result').append(p)
  }
  el('reading').textContent=note
  drawSquare()
}
function drawSquare(){
  const start=Number(el('half').value)
  const [r,c,z]=lines.slice(start,start+3)
  el('position').textContent='Ô '+luoshu[r+1][c+1]+' · Tầng '+(z+2)+' / 3'
  el('square').replaceChildren(...luoshu.flatMap((row,i)=>row.map((n,j)=>{
    const b=button(n,()=>{lines[start]=i-1;lines[start+1]=j-1;render()})
    const active=i===r+1 && j===c+1
    b.classList.toggle('active',active)
    b.setAttribute('aria-pressed',active)
    return b
  })))
}
el('pick').add(new Option('Chọn quẻ…',''))
el('pick').options[0].disabled=true
for(const h of hexagrams){
  el('pick').add(new Option(describe(h),h.id))
  el('catalog').append(button(describe(h),()=>{selectHex(h);el('studio').scrollIntoView();el('pick').focus({preventScroll:true})}))
}
el('pick').onchange=e=>selectHex(hexagrams[e.target.value-1])
el('half').onchange=drawSquare
el('decode').onsubmit=e=>{
  e.preventDefault()
  const chars=Array.from(el('code').value.normalize('NFC').replaceAll('␠',' '))
  if(chars.length!==2 || chars.some(c=>!alphabet.includes(c))){
    el('error').textContent='Nhập đúng hai ký hiệu a–z, dấu cách hoặc ␠.'
    return
  }
  lines=chars.flatMap(c=>decode(alphabet.indexOf(c)))
  render()
}
el('toss').onclick=()=>{
  const samples=crypto.getRandomValues(new Uint8Array(6))
  const values=Array.from(samples,b=>6+(b&1)+((b>>1)&1)+((b>>2)&1))
  const result=cast(values)
  lines=result.initial
  const moving=result.changing.flatMap((yes,i)=>yes?[i+1]:[])
  const transformed=analyze(result.final).matches[0]
  render('Ba xu, từ hào sơ lên hào thượng: '+values.join(' · ')+'. '+(moving.length?'Hào động '+moving.join(', ')+'. Quẻ biến '+describe(transformed)+'. '+transformed.question:'Sáu hào đều tĩnh.'))
}
for(const [direction,phase,a,b] of hetu){
  const row=el('pairs').insertRow()
  for(const text of [direction,phase,a+' · '+b]) row.insertCell().textContent=text
}
render()
