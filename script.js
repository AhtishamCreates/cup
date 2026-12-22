if('IntersectionObserver' in window){document.documentElement.classList.add('js');const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}));document.querySelectorAll('main h2,.card,.steps>div,.gal img,details,blockquote,form').forEach(x=>{x.classList.add('rv');o.observe(x)})}
m.onclick=()=>m.setAttribute('aria-expanded',document.querySelector('.links').classList.toggle('open'));document.querySelectorAll('.links a').forEach(a=>a.onclick=()=>document.querySelector('.links').classList.remove('open'));t.min=new Date().toLocaleDateString('en-CA');
y.textContent=new Date().getFullYear();
f.onsubmit=e=>{e.preventDefault();window.open('https://wa.me/447809686538?text='+encodeURIComponent(`Hello, I'm ${n.value}. I'd like to book ${s.value} on ${t.value}.`),'_blank')};

// Scroll progress bar
const bar = Object.assign(document.createElement('div'), { id: 'bar' });
document.body.append(bar);
let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    bar.style.transform = `scaleX(${scrollY / (document.body.scrollHeight - innerHeight)})`;
    ticking = false;
  });
}, { passive: true });

// Highlight the current section in the menu
const navLinks = [...document.querySelectorAll('.links a')];
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => entries
    .filter(e => e.isIntersecting)
    .forEach(e => navLinks.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id))),
    { rootMargin: '-40% 0px -55% 0px' });
  navLinks.forEach(a => { const s = document.querySelector(a.hash); if (s) spy.observe(s); });
}

// Gallery lightbox with arrow keys
const photos = [...document.querySelectorAll('.gal img')];
const box = document.createElement('dialog');
box.innerHTML = '<img alt=""><button class="btn" data-step="-1">Previous</button><button class="btn" data-step="1">Next</button><button class="btn line" data-step="0">Close</button>';
document.body.append(box);
let current = 0;
const show = i => {
  current = (i + photos.length) % photos.length;
  Object.assign(box.querySelector('img'), { src: photos[current].src, alt: photos[current].alt });
};
photos.forEach((p, i) => {
  p.tabIndex = 0;
  const open = () => { show(i); box.showModal(); };
  p.addEventListener('click', open);
  p.addEventListener('keydown', e => e.key === 'Enter' && open());
});
box.addEventListener('click', e => {
  if (e.target === box || e.target.dataset.step === '0') return box.close();
  if (e.target.dataset.step) show(current + Number(e.target.dataset.step));
});
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') show(current + 1);
  if (e.key === 'ArrowLeft') show(current - 1);
});

// Keep only one FAQ open at a time
const faqs = document.querySelectorAll('details');
faqs.forEach(d => d.addEventListener('toggle', () => d.open && faqs.forEach(x => x !== d && (x.open = false))));

