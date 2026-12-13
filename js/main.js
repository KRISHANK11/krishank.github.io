const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const menu = $('#menu'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);
addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('seen')), { threshold: .1 });
$$('.reveal').forEach(el => io.observe(el));
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting &&
  $$('nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id))), { rootMargin: '-45% 0px -50%' });
$$('main>section').forEach(s => spy.observe(s));
$$('[data-todo]').forEach(a => a.onclick = e => {
  if (a.getAttribute('href') !== '#contact') return;
  e.preventDefault(); $('#status').textContent = a.textContent + ' link coming soon.';
});

const song = $('#song'), sound = $('#sound');
const label = () => { sound.textContent = 'Music: ' + (song.paused ? 'off' : 'on'); sound.setAttribute('aria-pressed', !song.paused); };
song.onplay = song.onpause = label;
song.volume = .5;
const events = ['pointerdown', 'keydown'];
const stopWaiting = () => events.forEach(n => removeEventListener(n, firstTouch));
const firstTouch = e => { if (e.target === sound) return; stopWaiting(); song.play().catch(() => {}); };
sound.onclick = () => { stopWaiting(); song.paused ? song.play().catch(() => {}) : song.pause(); };
song.play().then(stopWaiting).catch(() => events.forEach(n => addEventListener(n, firstTouch)));
