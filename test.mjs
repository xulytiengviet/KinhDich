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
