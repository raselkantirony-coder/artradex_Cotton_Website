/* V4 QA: header measurements, navigation state, viewport-aware decorative motion. */
(()=>{'use strict';const root=document.documentElement,header=document.querySelector('#hdr'),nav=document.querySelector('#nav'),menu=document.querySelector('#menu'),toggle=nav?.querySelector('.navbar-toggler'),desktop=matchMedia('(min-width:1200px)');
if(!header||!nav||!menu||!toggle)return;
function measure(){const brand=nav.querySelector('.navbar-brand'),top=header.querySelector('.topbar'),style=getComputedStyle(nav);let h=(top?.getBoundingClientRect().height||0)+Math.max(brand.getBoundingClientRect().height,toggle.getBoundingClientRect().height)+parseFloat(style.paddingTop)+parseFloat(style.paddingBottom);if(Number.isFinite(h))root.style.setProperty('--header-offset',Math.ceil(h)+'px');root.classList.toggle('qa-scrolled',scrollY>350);}
let pending=false;function update(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;measure();});}window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update,{passive:true});if('ResizeObserver'in window)new ResizeObserver(update).observe(header);measure();
function closeDrops(){nav.querySelectorAll('.dropdown-toggle.show').forEach(el=>bootstrap.Dropdown.getOrCreateInstance(el).hide());}
function closeMenu(){closeDrops();if(!desktop.matches&&menu.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(menu,{toggle:false}).hide();}
menu.addEventListener('shown.bs.collapse',()=>{toggle.setAttribute('aria-label','Close navigation menu');measure();});menu.addEventListener('hidden.bs.collapse',()=>{toggle.setAttribute('aria-label','Open navigation menu');closeDrops();measure();});
document.addEventListener('click',e=>{if(!header.contains(e.target))closeMenu();});
menu.addEventListener('click',e=>{if(e.target.closest('a[href]:not(.dropdown-toggle)'))closeMenu();});
header.addEventListener('keydown',e=>{if(e.key==='Escape'&&!desktop.matches&&!nav.querySelector('.dropdown-toggle.show')&&menu.classList.contains('show')){closeMenu();toggle.focus();}});
desktop.addEventListener?.('change',()=>{closeDrops();if(menu.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(menu,{toggle:false}).hide();update();});
if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('qa-ambient-off',!e.isIntersecting)),{rootMargin:'100px'});document.querySelectorAll('.hero .scene,.phead .pscene,.marq,.vis,.trade-map').forEach(el=>io.observe(el));}
})();
