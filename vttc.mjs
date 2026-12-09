// VTTC 0.2 — modern, finite-state research model; no historical or divinatory claim.
export const VERSION = '0.2.0';
export const T = Object.freeze([-1,0,1]);
export function bal(n) { if(!Number.isSafeInteger(n)) throw new RangeError('integer required'); return ((n%3+4)%3)-1; }
function check(s,n) { if(!Array.isArray(s)||s.length!==n||!s.every(t=>T.includes(t))) throw new RangeError('invalid trits'); }
export function encode(s) { if(!Array.isArray(s)||![2,3,6].includes(s.length)) throw new RangeError('length 2,3,6'); check(s,s.length); return s.reduce((v,t)=>3*v+t+1,0); }
export function decode(n,k) { if(![2,3,6].includes(k)||!Number.isInteger(n)||n<0||n>=3**k) throw new RangeError('invalid index'); return Array.from({length:k},(_,i)=>Math.floor(n/3**(k-i-1))%3-1); }
export function orbit([x,y]) { check([x,y],2); return [bal(x+y),bal(y-x)]; }
export function inverse([a,b]) { check([a,b],2); return [bal(b-a),bal(-a-b)]; }
export function loShu(x,y) { const [a,b]=orbit([x,y]); return 5+3*a+b; }
export function transform(s) { check(s,3); return [...orbit(s.slice(0,2)),s[2]]; }
export function untransform(s) { check(s,3); return [...inverse(s.slice(0,2)),s[2]]; }
export function possibilities(s) { if(!Array.isArray(s)||![3,6].includes(s.length)) throw new RangeError('length 3,6'); check(s,s.length); return 2**s.filter(t=>t===0).length; }
export function crt(p,u) { if(!Number.isInteger(p)||p<0||p>3||!Number.isInteger(u)||u<0||u>26) throw new RangeError('invalid CRT'); return (81*p+28*u)%108; }
export function selfTest() {
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const checks=[];
 function verify(name,fn){try{checks.push({name,pass:!!fn()})}catch{checks.push({name,pass:false})}}
 verify('9 cặp trit và Lạc Thư',()=>{const s=[1,0,-1].map(y=>T.map(x=>loShu(x,y)));return eq(s,[[4,9,2],[3,5,7],[8,1,6]])&&Array.from({length:9},(_,n)=>decode(n,2)).every((v,n)=>encode(v)===n)});
 verify('Tổng tám đường = 15',()=>{const s=[1,0,-1].map(y=>T.map(x=>loShu(x,y)));return [...s,...[0,1,2].map(i=>s.map(r=>r[i])),s.map((r,i)=>r[i]),s.map((r,i)=>r[2-i])].every(r=>r.reduce((a,b)=>a+b,0)===15)});
 verify('M⁸=I và chu trình ngoài bậc 8',()=>Array.from({length:9},(_,n)=>decode(n,2)).every(v=>{let w=v;const seen=new Set();for(let i=0;i<8;i++){seen.add(w.join());w=orbit(w)}return eq(w,v)&&seen.size===(v.every(x=>x===0)?1:8)&&eq(inverse(orbit(v)),v)}));
 verify('27 bộ ba khả nghịch',()=>Array.from({length:27},(_,n)=>decode(n,3)).every((v,n)=>encode(v)===n&&eq(untransform(transform(v)),v)));
 verify('729 bộ sáu và 64 trạng thái cổ điển',()=>{let pure=0;for(let n=0;n<729;n++){const s=decode(n,6);if(encode(s)!==n)return false;if(possibilities(s)===1)pure++}return pure===64});
 verify('CRT108: 108 mã, đủ hai phần dư',()=>{const seen=new Set();for(let p=0;p<4;p++)for(let u=0;u<27;u++){const e=crt(p,u);if(e%4!==p||e%27!==u)return false;seen.add(e)}return seen.size===108});
 verify('Từ chối dữ liệu không hợp lệ',()=>{let n=0;for(const fn of [()=>decode(27,3),()=>encode([1,2,0]),()=>crt(4,0)])try{fn()}catch{n++}return n===3});
 return checks;
}
