// ---------- intro: tiny frame flips through photos, then the site appears ----------
(function(){
  const intro=document.querySelector('.intro');
  if(!intro) return;
  const seen=sessionStorage.getItem('introSeen');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finish=()=>{intro.classList.add('done');document.body.classList.add('ready');sessionStorage.setItem('introSeen','1')};
  if(seen||reduce||location.search.includes('nointro')){intro.classList.add('done');document.body.classList.add('ready');return}
  const imgs=[...intro.querySelectorAll('.intro-frame img')];
  let i=0;
  imgs.forEach((im,k)=>im.style.opacity=k?0:1);
  setTimeout(()=>{
    const t=setInterval(()=>{
      imgs[i].style.opacity=0; i=(i+1)%imgs.length; imgs[i].style.opacity=1;
    },140);
    setTimeout(()=>{clearInterval(t);setTimeout(finish,500)},imgs.length*140*2);
  },1000);
  intro.addEventListener('click',finish);
})();

// ---------- viewers: one large photo at a time, with a counter (a page can hold several) ----------
(function(){
  const viewers=[...document.querySelectorAll('.viewer')];
  if(!viewers.length) return;
  const pad=n=>String(n).padStart(2,'0');
  const all=viewers.map(v=>{
    const stage=v.querySelector('.stage'),imgs=[...stage.querySelectorAll('img')];
    const cur=v.querySelector('.counter b'),tot=v.querySelector('.counter span'),cap=v.querySelector('.caption');
    let i=0;
    tot.textContent=pad(imgs.length);
    const show=n=>{
      imgs[i].classList.remove('active');
      i=(n+imgs.length)%imgs.length;
      imgs[i].classList.add('active');
      cur.textContent=pad(i+1);
      if(cap&&!cap.hasAttribute('data-fixed')) cap.textContent=imgs[i].dataset.caption||'';
    };
    show(0);
    stage.querySelector('.zone.prev').addEventListener('click',()=>show(i-1));
    stage.querySelector('.zone.next').addEventListener('click',()=>show(i+1));
    v.querySelector('[data-prev]').addEventListener('click',()=>show(i-1));
    v.querySelector('[data-next]').addEventListener('click',()=>show(i+1));
    let x0=null;
    stage.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
    stage.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(dx<0?i+1:i-1);x0=null});
    return {v,show,get i(){return i}};
  });
  // arrow keys move the viewer nearest the middle of the screen
  addEventListener('keydown',e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight') return;
    const mid=innerHeight/2;
    const t=all.reduce((best,x)=>{const r=x.v.getBoundingClientRect(),d=Math.abs((r.top+r.bottom)/2-mid);return d<best.d?{x,d}:best},{x:all[0],d:Infinity}).x;
    t.show(t.i+(e.key==='ArrowRight'?1:-1));
  });
})();

// ---------- color blocks: reveal on scroll, header gets a cream bar once you scroll ----------
(function(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  const header=document.querySelector('.site-header');
  const check=()=>header.classList.toggle('scrolled',scrollY>40);
  addEventListener('scroll',check,{passive:true});check();
})();

// ---------- reviews: one at a time, photo changes with it ----------
(function(){
  const box=document.querySelector('.reviews-split');
  if(!box) return;
  const slides=[...box.querySelectorAll('.r-slide')],photos=[...box.querySelectorAll('.r-photo img')];
  let i=0;
  const show=n=>{
    slides[i].classList.remove('active');photos[i]&&photos[i].classList.remove('active');
    i=(n+slides.length)%slides.length;
    slides[i].classList.add('active');photos[i]&&photos[i].classList.add('active');
  };
  box.querySelector('[data-rprev]').addEventListener('click',()=>show(i-1));
  box.querySelector('[data-rnext]').addEventListener('click',()=>show(i+1));
})();

// ---------- work dropdown: hover on desktop, tap the + on phones ----------
document.querySelectorAll('.has-sub').forEach(el=>{
  const b=el.querySelector('.sub-toggle');
  b.addEventListener('click',()=>{const o=el.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'\u2013':'+'});
  document.addEventListener('click',e=>{if(!el.contains(e.target)){el.classList.remove('open');b.setAttribute('aria-expanded',false);b.textContent='+'}});
});

// ---------- contact form: until a Formspree ID is added, open an email instead ----------
(function(){
  const f=document.querySelector('.contact-form');
  if(!f) return;
  f.addEventListener('submit',e=>{
    if(!f.action.includes('YOUR_FORM_ID')) return;
    e.preventDefault();
    const d=new FormData(f),lines=[];
    for(const [k,v] of d.entries()) if(v) lines.push(k[0].toUpperCase()+k.slice(1)+': '+v);
    location.href='mailto:'+f.dataset.fallbackEmail+'?subject='+encodeURIComponent('New inquiry from '+(d.get('name')||'the website'))+'&body='+encodeURIComponent(lines.join('\n'));
  });
})();
