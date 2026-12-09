// Cửu Huyền 1.0 — VTTC modern reconstruction, not an ancient textual edition.
export const L=Object.freeze([[4,9,2],[3,5,7],[8,1,6]].map(Object.freeze));
export const PALACES=Object.freeze([
 ['Bắc','Khảm'],['Tây Nam','Khôn'],['Đông','Chấn'],['Đông Nam','Tốn'],['Trung cung','Trung'],['Tây Bắc','Càn'],['Tây','Đoài'],['Đông Bắc','Cấn'],['Nam','Ly']
].map(Object.freeze));
function valid(n,max){if(!Number.isInteger(n)||n<1||n>max)throw new RangeError('Chỉ số ngoài phạm vi');return n}
export function pair(n){valid(n,9);const a=Math.floor((n-1)/3)-1,b=(n-1)%3-1;return [a,b]}
export function palace(a,b){if(![-1,0,1].includes(a)||![-1,0,1].includes(b))throw new RangeError('Trit không hợp lệ');return 5+3*a+b}
export function quẻ(outer,inner){return 9*(valid(outer,9)-1)+valid(inner,9)}
export function split(n){valid(n,81);return [Math.floor((n-1)/9)+1,(n-1)%9+1]}
export function describe(n){const [outer,inner]=split(n);const trits=[...pair(outer),...pair(inner)];return {id:n,outer,inner,trits,opposite:82-n,outerName:PALACES[outer-1][1],innerName:PALACES[inner-1][1],balanced: n-41}}
export function encode(trits){if(!Array.isArray(trits)||trits.length!==4)throw new RangeError('Cần bốn trit');return quẻ(palace(...trits.slice(0,2)),palace(...trits.slice(2)))}
export const matrix=Object.freeze(Array.from({length:9},(_,r)=>Object.freeze(Array.from({length:9},(_,c)=>quẻ(L[Math.floor(r/3)][Math.floor(c/3)],L[r%3][c%3])))));
export const ordinal=Object.freeze(Array.from({length:9},(_,r)=>Object.freeze(Array.from({length:9},(_,c)=>quẻ(r+1,c+1)))));
export function selfTest(){
 const tests=[];const check=(name,fn)=>{try{tests.push({name,pass:!!fn()})}catch{tests.push({name,pass:false})}};
 check('9 cung ↔ 9 cặp trit',()=>Array.from({length:9},(_,i)=>i+1).every(n=>palace(...pair(n))===n));
 check('81 mã duy nhất và khả nghịch',()=>new Set(matrix.flat()).size===81&&Array.from({length:81},(_,i)=>i+1).every(n=>encode(describe(n).trits)===n&&quẻ(...split(n))===n));
 check('18 hàng/cột và 2 đường chéo có tổng 369',()=>[...matrix,...Array.from({length:9},(_,i)=>matrix.map(r=>r[i])),matrix.map((r,i)=>r[i]),matrix.map((r,i)=>r[8-i])].every(r=>r.reduce((a,b)=>a+b,0)===369));
 check('Đối tâm bù 82, tâm 41',()=>matrix[4][4]===41&&matrix.every((r,i)=>r.every((n,j)=>n+matrix[8-i][8-j]===82)));
 check('9 khối Lạc Thư: mỗi khối có một ngoại cung',()=>L.every((r,i)=>r.every((outer,j)=>L.every((row,a)=>row.every((inner,b)=>matrix[3*i+a][3*j+b]===quẻ(outer,inner))))));
 check('Phủ đủ 3⁴ trit và 16 trạng thái thuần ±1',()=>Array.from({length:81},(_,i)=>describe(i+1).trits).filter(v=>v.every(t=>t!==0)).length===16);
 check('Từ chối mã ngoài miền',()=>{let n=0;for(const f of [()=>split(0),()=>split(82),()=>quẻ(10,1),()=>encode([0,0,0,2])])try{f()}catch{n++}return n===4});
 return tests;
}
