(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Language: Hindi default, no reload */
  const tr = $$('[data-en]');
  tr.forEach(el => el.dataset.hi = el.innerHTML);
  function setLang(l) {
    tr.forEach(el => el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.hi);
    $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
    document.documentElement.lang = l;
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  setLang('hi');

  /* Toast */
  const toast = $('#toast'); let tt;
  const say = m => { toast.textContent = m; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 4000); };

  /* Music */
  const bgm = $('#bgm'), music = $('#music'), playIc = $('#playIc'), muteBtn = $('#muteBtn');
  let audioOk = true;
  const ui = p => { music.classList.toggle('playing', p); playIc.textContent = p ? '❚❚' : '▶'; };
  const missing = () => say('Music file missing: add assets/music/wedding-music.mp3');
  bgm.volume = .6;
  bgm.addEventListener('error', () => { audioOk = false; ui(false); missing(); });
  bgm.addEventListener('play', () => ui(true));
  bgm.addEventListener('pause', () => ui(false));
  const playMusic = () => bgm.play().catch(() => ui(false));
  $('#playBtn').addEventListener('click', () => { if (!audioOk) return missing(); bgm.paused ? playMusic() : bgm.pause(); });
  muteBtn.addEventListener('click', () => { bgm.muted = !bgm.muted; muteBtn.textContent = bgm.muted ? '🔇' : '🔊'; });

  /* Petals */
  const pet = $('#petals');
  function petals() {
    if (reduce) return;
    setInterval(() => {
      if (document.hidden || pet.children.length > 14) return;
      const p = document.createElement('i'); p.className = 'petal';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
      p.style.animationDuration = 9 + Math.random() * 7 + 's';
      pet.appendChild(p); setTimeout(() => p.remove(), 17000);
    }, 1400);
  }

  /* Envelope: opens only on user click/tap */
  const intro = $('#intro'), env = $('#envelope'); let opened = false;
  function openInvite() {
    if (opened) return; opened = true;
    intro.classList.add('opening');
    env.classList.add('open');
    music.hidden = false; playMusic();
    setTimeout(() => {
      intro.classList.add('gone'); document.body.classList.remove('locked');
      window.scrollTo(0, 0); petals(); setTimeout(() => intro.remove(), 1100);
    }, reduce ? 200 : 1900);
  }
  env.addEventListener('click', openInvite);
  $('#openBtn').addEventListener('click', openInvite);

  /* Menu */
  const menu = $('#menu'), mb = $('#menuBtn');
  mb.addEventListener('click', () => mb.setAttribute('aria-expanded', menu.classList.toggle('show')));
  $$('#menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('show'); mb.setAttribute('aria-expanded', false); }));

  /* Countdown: 09 Dec 2026 00:00 IST */
  const target = new Date('2026-12-09T00:00:00+05:30').getTime();
  const pad = n => String(n).padStart(2, '0');
  let cdTimer;
  function tick() {
    const d = target - Date.now();
    if (d <= 0) { $('#cd').hidden = true; $('#cd-done').hidden = false; clearInterval(cdTimer); return; }
    $('#cd-d').textContent = pad(Math.floor(d / 864e5));
    $('#cd-h').textContent = pad(Math.floor(d % 864e5 / 36e5));
    $('#cd-m').textContent = pad(Math.floor(d % 36e5 / 6e4));
    $('#cd-s').textContent = pad(Math.floor(d % 6e4 / 1e3));
  }
  cdTimer = setInterval(tick, 1000); tick();

  /* Scroll reveal */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
    $$('.rv').forEach(el => io.observe(el));
  } else $$('.rv').forEach(el => el.classList.add('in'));

  /* Lightbox */
  const lb = $('#lb'), lbi = $('img', lb);
  $$('.frame').forEach(f => f.addEventListener('click', () => { lbi.src = f.dataset.full; lb.hidden = false; }));
  lb.addEventListener('click', () => lb.hidden = true);
  addEventListener('keydown', e => { if (e.key === 'Escape') lb.hidden = true; });
})();
