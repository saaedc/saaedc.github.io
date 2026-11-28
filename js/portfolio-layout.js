(() => {
const highlights = [
 ['Azure VM provisioning and firewall licensing','Panorama registration and vault secret retrieval','Git-based delivery through an existing CI/CD workflow'],
 ['Existing vendor modules and custom Ruckus / Huawei modules','Current vs. desired state checks; changes only when needed','Automated Nautobot updates and ServiceNow ticket closure']
];
function enhance(){
 const skills=document.getElementById('skills');
 if(skills){const headings=[...skills.querySelectorAll('h2,h3,h4,h5,strong,div')]; const first=headings.find(e=>e.textContent.trim()==='Microsoft Azure' && e.children.length===0); if(first){let node=first.parentElement; while(node && node!==skills){if(node.parentElement && node.parentElement.children.length===6){node.parentElement.classList.add('portfolio-skills-grid');break;}node=node.parentElement;}}}
 const projects=document.getElementById('projects'); if(!projects)return;
 SITE.projects.items.forEach((item,i)=>{const para=[...projects.querySelectorAll('p')].find(e=>e.textContent.trim()===item.description);if(!para||para.nextElementSibling?.classList.contains('portfolio-highlights'))return;const ul=document.createElement('ul');ul.className='portfolio-highlights';(highlights[i] || []).forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.append(li);});para.after(ul);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhance);else enhance();
})();
(() => {
  function initReveal() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const main = document.getElementById('content');
    if (!main) return;
    const selector = 'h1,h2,h3,h4,h5,p,li,dt,dd,figcaption, .tag, .chip, .pill, .badge, .skill-tag, .skill-chip, a.btn, button, img, #skills .portfolio-skills-grid > * span';
    const candidates = [...main.querySelectorAll(selector)].filter(el => el.getClientRects().length && !el.closest('[hidden], [aria-hidden="true"]'));
    const targets = candidates.filter(el => !candidates.some(parent => parent !== el && parent.contains(el)));
    const observer = new IntersectionObserver(entries => {
      let index = 0;
      entries.filter(e => e.isIntersecting).sort((a,b) => a.boundingClientRect.top-b.boundingClientRect.top || a.boundingClientRect.left-b.boundingClientRect.left).forEach(entry => {
        entry.target.style.setProperty('--reveal-delay', `${Math.min(index++, 7)*55}ms`);
        entry.target.classList.add('portfolio-visible');
      });
      entries.filter(e => !e.isIntersecting).forEach(entry => {
        entry.target.classList.remove('portfolio-visible');
        entry.target.style.setProperty('--reveal-delay','0ms');
      });
    }, {threshold:0, rootMargin:'0px'});
    targets.forEach(el => {el.classList.add('portfolio-reveal'); observer.observe(el);});
    function revealDestination() {
      const destination = document.getElementById(location.hash.slice(1));
      if (!destination) return;
      targets.forEach(el => {if (destination.contains(el) && el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0) el.classList.add('portfolio-visible');});
    }
    window.addEventListener('hashchange', revealDestination);
    revealDestination();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initReveal); else initReveal();
})();
