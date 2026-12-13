(() => {
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
  if (!calm) $$('[data-parallax]').forEach(el => el.style.translate = `0 ${scrollY * el.dataset.parallax}px`);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const eq = $('.eq');
for (let i = 0; i < 40; i++) { const b = document.createElement('i'); b.style.animationDelay = `-${Math.random() * 2}s`; eq.append(b); }
const c = $('#stars'), x = c.getContext('2d');
let dots = [];
const size = () => { c.width = c.offsetWidth; c.height = c.offsetHeight;
  dots = Array.from({ length: 60 }, () => [Math.random() * c.width, Math.random() * c.height, Math.random() * 1.6 + .3]); };
const draw = () => { x.clearRect(0, 0, c.width, c.height); x.fillStyle = '#9fc0ff';
  dots.forEach(d => { if (!calm) d[1] = (d[1] - d[2] * .15 + c.height) % c.height; x.beginPath(); x.arc(d[0], d[1], d[2], 0, 7); x.fill(); });
  if (!calm) requestAnimationFrame(draw); };
size(); draw(); addEventListener('resize', () => { size(); if (calm) draw(); });
if (calm || !matchMedia('(pointer:fine)').matches) return;
addEventListener('pointermove', e => {
  $('#cursor').style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  $('#cursor').classList.toggle('big-ring', !!e.target.closest('a,button'));
});
$$('.magnetic').forEach(m => {
  m.onpointermove = e => { const r = m.getBoundingClientRect();
    m.style.translate = `${(e.clientX - r.x - r.width / 2) * .25}px ${(e.clientY - r.y - r.height / 2) * .35}px`; };
  m.onpointerleave = () => m.style.translate = '';
});
})();
