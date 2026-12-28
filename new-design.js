// New design effects only — no data touched. Transform/opacity = smooth.
(function(){
var bar=document.createElement('div');bar.id='nd-progress';document.body.appendChild(bar);
var glow=document.createElement('div');glow.id='nd-glow';document.body.appendChild(glow);
var ticking=false;
addEventListener('scroll',function(){if(ticking)return;ticking=true;requestAnimationFrame(function(){
 var h=document.documentElement;bar.style.transform='scaleX('+(h.scrollTop/(h.scrollHeight-h.clientHeight||1))+')';ticking=false;});},{passive:true});
if(matchMedia('(pointer:fine)').matches){
 addEventListener('pointermove',function(e){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';},{passive:true});
 // 3D tilt on cards
 document.querySelectorAll('.project-card,.app-card,.pub-card,.about-card,.fav-website-item').forEach(function(c){
  c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   c.style.transform='perspective(900px) rotateY('+(x*9)+'deg) rotateX('+(-y*9)+'deg) translateY(-8px)';});
  c.addEventListener('pointerleave',function(){c.style.transform='';});
 });
}
var io=new IntersectionObserver(function(es){es.forEach(function(e,i){if(e.isIntersecting){e.target.style.transitionDelay=(i%4*90)+'ms';e.target.classList.add('nd-in');io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll('section .about-card,section .project-card,section .app-card,section .pub-card,section .skill-card,section .contact-card,section .fav-website-item,.section-title').forEach(function(el){el.classList.add('nd-reveal');io.observe(el);});
})();
