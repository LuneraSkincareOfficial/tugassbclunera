const b=document.querySelector('.burger'),n=document.getElementById('menu');
const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Tutup menu':'Buka menu')};
b.addEventListener('click',()=>set(!n.classList.contains('open')));
n.addEventListener('click',e=>{if(e.target.tagName==='A')set(false)});
