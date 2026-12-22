const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
// Navbar background and back-to-top
const onScroll=()=>{$('#nav').classList.toggle('solid',scrollY>40);$('.top').classList.toggle('show',scrollY>700)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
// Scroll reveals (content stays visible without JS support)
if('IntersectionObserver' in window){document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
$$('.rv').forEach(el=>io.observe(el));}
// Mobile drawer: close, then travel to the section
$$('#menu a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const m=bootstrap.Offcanvas.getInstance($('#menu'));if(!m||innerWidth>991)return;e.preventDefault();
$('#menu').addEventListener('hidden.bs.offcanvas',()=>location.hash=a.hash,{once:true});m.hide();}));
// Preselect product from a collection link
$$('[data-p]').forEach(a=>a.addEventListener('click',()=>$('#product').value=a.dataset.p));
// Lightbox (Esc closes natively)
const box=$('#box');
$$('.gal button').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');box.querySelector('img').src=i.src;box.querySelector('img').alt=i.alt;box.querySelector('p').textContent=i.alt;box.showModal();}));
box.addEventListener('click',e=>{if(e.target===box||e.target.tagName==='BUTTON')box.close()});
// Enquiry form to WhatsApp
$('#form').addEventListener('submit',e=>{e.preventDefault();const t=[...new FormData(e.target)].map(([k,v])=>`${k}: ${v.trim()}`).join('\n');
location.href='https://wa.me/919487935441?text='+encodeURIComponent('Furniture enquiry\n'+t);});
// Hero room switcher
$$('.rooms button').forEach(b=>b.addEventListener('click',()=>{const s=$('.stage');s.querySelector('img').src=b.dataset.src;s.querySelector('img').style.visibility='';s.classList.remove('swap');void s.offsetWidth;s.classList.add('swap');$$('.rooms button').forEach(x=>x.setAttribute('aria-pressed',x===b))}));
