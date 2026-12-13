
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// ==========================================
// NAVIGATION MENU
// ==========================================

const menu = $('#menu');
const nav = $('#nav');

const setMenu = open => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};

menu.onclick = () => setMenu(!nav.classList.contains('open'));

nav.onclick = () => setMenu(false);

addEventListener('keydown', e => {
  if (e.key === 'Escape') setMenu(false);
});


// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

const io = new IntersectionObserver(
  es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('seen');
    }
  }),
  { threshold: 0.1 }
);

$$('.reveal').forEach(el => io.observe(el));


// ==========================================
// ACTIVE NAVIGATION HIGHLIGHT
// ==========================================

const spy = new IntersectionObserver(
  es => es.forEach(e => {
    if (e.isIntersecting) {
      $$('nav a').forEach(a => {
        a.classList.toggle(
          'on',
          a.hash === '#' + e.target.id
        );
      });
    }
  }),
  { rootMargin: '-45% 0px -50%' }
);

$$('main>section').forEach(s => spy.observe(s));


// ==========================================
// CONTACT LINKS
// ==========================================

$$('[data-todo]').forEach(a => {
  a.onclick = e => {
    if (a.getAttribute('href') !== '#contact') return;

    e.preventDefault();

    const status = $('#status');

    if (status) {
      status.textContent =
        a.textContent + ' link coming soon.';
    }
  };
});


// ==========================================
// BACKGROUND MUSIC
// ==========================================

const song = $('#song');
const sound = $('#sound');

let musicStarted = false;

// Initial settings
song.volume = 0.5;
song.loop = true;

// Update music button
const updateMusicLabel = () => {
  sound.textContent = 'Music: ' + (song.paused ? 'off' : 'on');

  sound.setAttribute(
    'aria-pressed',
    String(!song.paused)
  );
};

song.addEventListener('play', updateMusicLabel);
song.addEventListener('pause', updateMusicLabel);

// Start music after first interaction
const startMusic = async () => {
  if (musicStarted) return;

  try {
    await song.play();

    musicStarted = true;

    updateMusicLabel();

    // Remove automatic start listeners
    document.removeEventListener('pointerdown', startMusic);
    document.removeEventListener('keydown', startMusic);

  } catch (error) {
    console.log('Music playback waiting for interaction.');
  }
};

// PC mouse + mobile touchscreen
document.addEventListener('pointerdown', startMusic);

// Keyboard interaction
document.addEventListener('keydown', startMusic);

// Manual music toggle
sound.addEventListener('click', async () => {

  if (song.paused) {

    try {
      await song.play();
      musicStarted = true;
    } catch (error) {
      console.log('Unable to play music:', error);
    }

  } else {

    song.pause();

  }

  updateMusicLabel();

});

// Initial button state
updateMusicLabel();
