import assert from 'node:assert/strict'
import {hexagrams,digit,decode,analyze,cast,luoshu,hetu,alphabet} from './model.mjs'
import {labels} from './labels.mjs'
assert.deepEqual(hexagrams.map(h=>h.id),Array.from({length:64},(_,i)=>i+1))
assert.equal(new Set(hexagrams.map(h=>h.lines.join(','))).size,64)
for(const h of hexagrams) assert.deepEqual(analyze(h.lines).matches,[h])
assert.equal(analyze([...decode(26),...decode(0)]).matches[0].id,11)
const codes=new Set()
for(let a=0;a<27;a++) for(let b=0;b<27;b++){
  const lines=[...decode(a),...decode(b)]
  const result=analyze(lines)
  assert.deepEqual(result.digits,[a,b])
  assert.equal(result.code,alphabet[a]+alphabet[b])
  assert.equal(result.matches.length,2**lines.filter(x=>x===0).length)
  codes.add(result.code)
}
assert.equal(codes.size,729)
for(let i=0;i<4096;i++){
  const values=Array.from({length:6},(_,k)=>6+(Math.floor(i/4**k)%4))
  const {initial,final,changing}=cast(values)
  values.forEach((x,k)=>{
    assert.equal(initial[k],[7,9].includes(x)?1:-1)
    assert.equal(final[k],[6,7].includes(x)?1:-1)
    assert.equal(changing[k],initial[k]!==final[k])
  })
}
const sums=[...luoshu,...[0,1,2].map(i=>luoshu.map(row=>row[i])),luoshu.map((r,i)=>r[i]),luoshu.map((r,i)=>r[2-i])]
assert.ok(sums.every(x=>x.reduce((a,b)=>a+b)===15))
assert.equal(new Set(hetu.flatMap(row=>row.slice(2))).size,10)
assert.equal(labels.length,64)
assert.ok(labels.every(x=>/^[a-z ]+$/.test(x.cvss)))
assert.throws(()=>decode(27));assert.throws(()=>digit([0,1,2]))
console.log('OK · 64 quẻ · 729 mã · 4096 phép biến · Hà Đồ/Lạc Thư · 64 nhãn')

import {selfTest as verifyVTTC} from './vttc.mjs'
for(const test of verifyVTTC()) assert.ok(test.pass,test.name)
console.log('OK · VTTC algebra · 7 verification groups')

import {selfTest as verifyCuuHuyen} from './cuuhuyen.mjs'
for(const t of verifyCuuHuyen()) assert.ok(t.pass,t.name)
console.log('OK · Cửu Huyền · 81 quẻ · 20 đường tổng 369 · 7 nhóm kiểm chứng')

// Unicode source regression and canonical-equivalence tests. No stripping of accents.
import {readFileSync} from 'node:fs'
for(const name of ['index.html','style.css','app.mjs','catalog.mjs','labels.mjs','model.mjs','vttc.mjs','cuuhuyen.mjs','README.md']) {
 const source=readFileSync(new URL(name,import.meta.url),'utf8')
 assert.equal(source,source.normalize('NFC'),name+' must be Unicode NFC')
 assert.ok(!source.includes('\\uFFFD'.replace('\\uFFFD',String.fromCodePoint(0xfffd))),name+' contains replacement character')
}
for(const word of ['Việt','Dịch','Huyền','Giải','Cửu','Đồ','Lạc','Thư','Nguyễn','Trường','ắ','ặ','ễ','ợ','Đ','đ']) assert.equal(word.normalize('NFD').normalize('NFC'),word)
assert.ok(readFileSync(new URL('index.html',import.meta.url),'utf8').includes('fonts.googleapis.com/css2?family=Noto+Sans'))
console.log('OK · UTF-8 / NFC · Google Noto · Vietnamese canonical equivalence')

const faithHtml=readFileSync(new URL('index.html',import.meta.url),'utf8');
for(const id of ['dao','huyen-su','huyen-ke','tu-duong','cuu-huyen','maps','tam-tai','vttc','legacy']) assert.ok(faithHtml.includes('id="'+id+'"'),id);
assert.equal((faithHtml.match(/class="faith-chapter" id="thien-/g)||[]).length,12);
assert.ok(faithHtml.includes('越易玄解'));
assert.ok(faithHtml.includes('faith.mjs?v=1'));
const faithJs=readFileSync(new URL('faith.mjs',import.meta.url),'utf8');assert.equal(faithJs,faithJs.normalize('NFC'));assert.ok(!faithJs.includes(String.fromCodePoint(0xfffd)));
console.log('OK · devotional site · 12 chapters · 9 required sections · NFC');

assert.ok(faithHtml.includes('id="mach-viet"')&&faithHtml.includes('id="hoc-thuat"'));
assert.ok(faithHtml.includes('assets/nhat-the-huyen-quang.webp'));
const art=readFileSync(new URL('assets/nhat-the-huyen-quang.webp',import.meta.url));assert.equal(art.toString('ascii',0,4),'RIFF');assert.equal(art.toString('ascii',8,12),'WEBP');
assert.ok(!faithHtml.includes('Không phải kiểm chứng lịch sử.'));
console.log('OK · Mạch Việt · WebP asset · editorial review');
