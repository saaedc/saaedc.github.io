(() => {
 function initTheme(){
  const nav=document.getElementById('navbar'); if(!nav)return;
  const hero=document.querySelector('#hero, #content > .hero');
  function update(){document.documentElement.style.setProperty('--portfolio-nav-height',`${nav.getBoundingClientRect().height}px`);nav.classList.toggle('portfolio-at-top',hero ? hero.getBoundingClientRect().bottom>nav.getBoundingClientRect().height : scrollY<100);}
  update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);if('ResizeObserver' in window)new ResizeObserver(update).observe(nav);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initTheme);else initTheme();
})();
