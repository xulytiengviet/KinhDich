// Personal devotional reading tools; no tracking or storage.
const q=id=>document.getElementById(id);
const chapters=[...document.querySelectorAll('.faith-chapter')];
q('faith-expand').onclick=()=>chapters.forEach(d=>d.open=true);
q('faith-collapse').onclick=()=>chapters.forEach(d=>d.open=false);
q('faith-font').onclick=()=>{const on=q('huyen-su').classList.toggle('faith-large');q('faith-font').setAttribute('aria-pressed',String(on));};
function openChapter(){const id=location.hash.slice(1);if(/^thien-(?:[1-9]|1[0-2])$/.test(id)){const d=q(id);if(d)d.open=true;}}
window.addEventListener('hashchange',openChapter);openChapter();
for(const a of document.querySelectorAll('.faith-toc a'))a.addEventListener('click',()=>{const d=q(a.hash.slice(1));if(d)d.open=true;});
const prompts=['Hôm nay, điều gì tôi có thể buông bớt để sống nhẹ nhàng hơn?','Tôi có thể lắng nghe ai, hoặc cân bằng điều gì trước khi quyết định?','Hôm nay, tôi có thể thực hiện một việc thiện nhỏ nào?'];
const buttons=[...document.querySelectorAll('[data-reflect]')];function reflect(i){q('faith-question').textContent=prompts[i];buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));}
buttons.forEach((b,i)=>b.onclick=()=>reflect(i));reflect(0);
