import {entries, wen, trigrams} from './catalog.mjs'
export const alphabet = 'abcdefghijklmnopqrstuvwxyz '
export const luoshu = [[4,9,2],[3,5,7],[8,1,6]]
export const hetu = [['Bắc','Thủy',1,6],['Nam','Hỏa',2,7],['Đông','Mộc',3,8],['Tây','Kim',4,9],['Trung cung','Thổ',5,10]]

export function digit(lines) {
  if (lines.length !== 3 || !lines.every(x => [-1,0,1].includes(x))) throw RangeError('Cần ba trit hợp lệ')
  return lines.reduce((sum,x) => 3*sum+x+1,0)
}
export function decode(n) {
  if (!Number.isInteger(n) || n<0 || n>26) throw RangeError('Chỉ số ngoài Base27')
  return [9,3,1].map(weight => Math.floor(n/weight)%3-1)
}
export const hexagrams = wen.flatMap((row,outer) => row.map((id,inner) => {
  const lines = [inner,outer].flatMap(bits => [0,1,2].map(i => bits & (1<<i) ? 1 : -1))
  return {id,name:entries[id-1][0],question:entries[id-1][1],inner:trigrams[inner],outer:trigrams[outer],lines}
})).sort((a,b) => a.id-b.id)

export function analyze(lines) {
  if (lines.length !== 6) throw RangeError('Cần sáu hào')
  const digits = [digit(lines.slice(0,3)),digit(lines.slice(3))]
  const matches = hexagrams.filter(h => lines.every((x,i) => x===0 || x===h.lines[i]))
  return {digits,code:digits.map(i => alphabet[i]).join(''),matches}
}
export function cast(values) {
  if(values.length!==6 || !values.every(x=>[6,7,8,9].includes(x))) throw RangeError('Giá trị hào phải từ 6 đến 9')
  const initial=values.map(x=>x%2 ? 1 : -1)
  const changing=values.map(x=>x===6 || x===9)
  return {initial,changing,final:initial.map((x,i)=>changing[i] ? -x : x)}
}
