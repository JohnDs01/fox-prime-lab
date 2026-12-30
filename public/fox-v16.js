const number="5521966816644";
const whatsapp=message=>"https://wa.me/"+number+"?text="+encodeURIComponent(message);
document.querySelectorAll(".wa").forEach(a=>{a.href=whatsapp(a.dataset.message)});
document.querySelectorAll(".service-book").forEach(a=>{
 const price=a.closest('.wash-card').querySelector('[data-price]').textContent;
 a.href=whatsapp("Fala, Fox! Quero contratar o seu serviço! Gostaria de agendar "+a.dataset.service+" para carro de passeio (R$ "+price+",00). Qual horário está disponível?");
});
const menu=document.querySelector(".menu"),nav=document.querySelector(".nav");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Abrir menu")}
menu.addEventListener("click",()=>{if(nav.classList.contains("open"))closeMenu();else{nav.classList.add("open");menu.setAttribute("aria-expanded","true");menu.setAttribute("aria-label","Fechar menu")}});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
const zoom=document.querySelector('#zoom');
const full=zoom.querySelector('img');
let photos=[],photoIndex=0;
function showPhoto(index){
 photoIndex=(index+photos.length)%photos.length;
 const photo=photos[photoIndex].querySelector('img');
 full.src=photo.src;
 full.alt=photo.alt;
 zoom.querySelector('p').textContent=photo.dataset.art?photo.alt+" · Imagem ilustrativa":"Trabalho do Fox · "+photo.alt;
}
document.querySelectorAll('.shot').forEach(button=>button.addEventListener('click',()=>{
 photos=[...document.querySelectorAll('.pair:not([hidden]) .shot')];
 showPhoto(photos.indexOf(button));
 zoom.showModal();
}));
zoom.querySelector('.prev-photo').onclick=()=>showPhoto(photoIndex-1);
zoom.querySelector('.next-photo').onclick=()=>showPhoto(photoIndex+1);
zoom.addEventListener('keydown',event=>{
 if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
  event.preventDefault();
  showPhoto(photoIndex+(event.key==='ArrowRight'?1:-1));
 }
});
let startTouch;
full.addEventListener('touchstart',e=>{startTouch=e.touches.length===1?e.touches[0]:null},{passive:true});
full.addEventListener('touchmove',e=>{if(e.touches.length>1)startTouch=null},{passive:true});
full.addEventListener('touchend',e=>{
 if(!startTouch)return;
 const dx=e.changedTouches[0].clientX-startTouch.clientX;
 const dy=e.changedTouches[0].clientY-startTouch.clientY;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))showPhoto(photoIndex+(dx<0?1:-1));
 startTouch=null;
});
zoom.querySelector('[aria-label="Fechar foto"]').onclick=()=>zoom.close();
zoom.onclick=event=>{if(event.target===zoom)zoom.close()};
const filters=document.querySelectorAll('[data-filter]');
filters.forEach(filter=>filter.addEventListener('click',()=>{
 filters.forEach(el=>el.setAttribute('aria-pressed',String(el===filter)));
 document.querySelectorAll('[data-group]').forEach(group=>{
  group.hidden=filter.dataset.filter!=='all'&&group.dataset.group!==filter.dataset.filter;
 });
}));

const track=document.querySelector('.photo-grid');
const controls=document.querySelector('.slide-controls');
track.after(controls);
const dots=controls.querySelector('.steps');
const narrow=matchMedia('(max-width:850px)');
let slides=[],current=0;
function markSlide(){
 const origin=track.getBoundingClientRect().left;
 current=slides.findIndex(el=>el.getBoundingClientRect().left>=origin-el.offsetWidth/2);
 [...dots.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===current)));
}
function moveSlide(index){
 if(controls.hidden)return;
 current=(index+dots.childElementCount)%dots.childElementCount;
 track.scrollTo({left:slides[current].offsetLeft-slides[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function refreshSlides(){
 slides=[...track.querySelectorAll('.pair:not([hidden])')];
 track.scrollLeft=0;
 const count=slides.length-(narrow.matches?0:1);
 controls.hidden=count<=1;
 dots.replaceChildren();
 for(let i=0;i<count;i++){
  const dot=document.createElement('button');
  dot.setAttribute('aria-label','Ir ao slide '+(i+1)+' de '+count);
  dot.onclick=()=>moveSlide(i);
  dots.append(dot);
 }
 markSlide();
}
controls.querySelector('.back').onclick=()=>moveSlide(current-1);
controls.querySelector('.next').onclick=()=>moveSlide(current+1);
track.addEventListener('scroll',markSlide,{passive:true});
track.addEventListener('keydown',e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();track.focus({preventScroll:true});moveSlide(current+(e.key==='ArrowRight'?1:-1))}
});
filters.forEach(el=>el.addEventListener('click',refreshSlides));
narrow.addEventListener('change',refreshSlides);
refreshSlides();
const zap=document.querySelector('#zap');
try{zap.hidden=sessionStorage.getItem('fox-zap-closed')==='1'}catch{}
zap.querySelector('button').onclick=()=>{
 zap.hidden=true;
 try{sessionStorage.setItem('fox-zap-closed','1')}catch{}
};

