export function initNav() {
  const header=document.querySelector('.site-header');
  const links=[...document.querySelectorAll('.nav a[href^="#"]')];
  const targets=links.map(a=>[a,document.querySelector(a.getAttribute('href'))]).filter(([,s])=>s);
  const update=()=>{
    header.classList.toggle('scrolled',scrollY>8);
    let current=null;
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4) current=targets.at(-1)?.[0];
    else for(const [a,s] of targets) if(s.getBoundingClientRect().top<=innerHeight*0.4) current=a;
    links.forEach(a=>a===current?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  };
  addEventListener('scroll',update,{passive:true}); addEventListener('resize',update); update();
  new ResizeObserver(update).observe(document.body);
  const menu=document.querySelector('.dl-menu');
  if(menu){ menu.addEventListener('click',e=>{ if(e.target.closest('.dl-options a')) menu.open=false; });
    document.addEventListener('click',e=>{ if(menu.open&&!menu.contains(e.target)) menu.open=false; });
    document.addEventListener('keydown',e=>{ if(e.key==='Escape') menu.open=false; }); }
}
