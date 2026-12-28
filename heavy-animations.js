// Heavy animations layer — decorative only, no data touched.
// Smooth rules: transform/opacity, rAF-throttled, passive listeners,
// capped particles, pauses when tab hidden, reduced-motion respected.
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var fine=matchMedia('(pointer:fine)').matches;

// aurora blobs
['b1','b2','b3'].forEach(function(c){var d=document.createElement('div');d.className='nd-blob '+c;d.setAttribute('aria-hidden','true');document.body.appendChild(d);});

// particle canvas (desktop only, capped, pauses offscreen/hidden)
if(fine&&innerWidth>768){
 var cv=document.createElement('canvas');cv.id='nd-particles';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
 var ctx=cv.getContext('2d'),W,H,pts=[],N=Math.min(70,Math.floor(innerWidth/22));
 function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;}
 size();addEventListener('resize',size,{passive:true});
 var cols=['200,241,105','255,107,74','139,124,255','255,158,207'];
 for(var i=0;i<N;i++)pts.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2.2+.6,s:Math.random()*.45+.12,c:cols[i%4],p:Math.random()*6.28});
 var run=true;document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run)requestAnimationFrame(tick);});
 function tick(t){if(!run)return;ctx.clearRect(0,0,W,H);
  for(var j=0;j<pts.length;j++){var p=pts[j];p.y-=p.s;p.x+=Math.sin(t/1600+p.p)*.35;
   if(p.y<-6){p.y=H+6;p.x=Math.random()*W;}
   ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.29);ctx.fillStyle='rgba('+p.c+',.55)';ctx.fill();}
  requestAnimationFrame(tick);}
 requestAnimationFrame(tick);
}

if(fine){
 // card spotlight position + stronger tilt with glare vars
 document.querySelectorAll('.project-card,.app-card,.pub-card,.about-card,.skill-card,.contact-card,.fav-website-item').forEach(function(c){
  c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();
   c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
   c.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');},{passive:true});
 });
 // magnetic buttons
 document.querySelectorAll('.cta-button,a.btn,.hire-btn').forEach(function(b){
  b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();
   b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.22)+'px,'+((e.clientY-r.top-r.height/2)*.32-3)+'px) scale(1.04)';},{passive:true});
  b.addEventListener('pointerleave',function(){b.style.transform='';});
 });
 // cursor trail (throttled)
 var last=0;
 addEventListener('pointermove',function(e){var now=performance.now();if(now-last<55)return;last=now;
  var d=document.createElement('div');d.className='nd-trail';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';
  document.body.appendChild(d);setTimeout(function(){d.remove();},680);},{passive:true});
}

// parallax hero image + scroll-velocity skew on section inners (rAF, capped)
var heroImg=document.querySelector('.hero-section img');
var skewEls=document.querySelectorAll('section .container,section .section-container');
skewEls.forEach(function(el){el.classList.add('nd-skew');});
var lastY=scrollY,ticking=false;
addEventListener('scroll',function(){if(ticking)return;ticking=true;
 requestAnimationFrame(function(){
  var y=scrollY,v=Math.max(-1.4,Math.min(1.4,(y-lastY)*.012));lastY=y;
  skewEls.forEach(function(el){el.style.setProperty('--skew',v+'deg');});
  if(heroImg&&y<innerHeight)heroImg.style.translate='0 '+(y*.08)+'px';
  ticking=false;
  setTimeout(function(){skewEls.forEach(function(el){el.style.setProperty('--skew','0deg');});},140);
 });},{passive:true});
})();
