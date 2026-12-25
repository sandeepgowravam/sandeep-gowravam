// ===== REALISTIC VIDEO / VOLUMETRIC REPULSOR INTRO =====
// ===== REALISTIC VIDEO INTRO (LOOPS UNTIL TAP / CLICK) =====
function playIntro() {
  const intro = document.getElementById('im-intro');
  const video = document.getElementById('im-video');
  const canvas = document.getElementById('intro-canvas');
  const ctx = canvas.getContext('2d');
  const typed = document.getElementById('im-typed');
  const fill = document.getElementById('im-bar-fill');
  const sub = document.getElementById('im-sub');
  const msg = "Welcome to Sandeep Gowravam Website";

  document.body.classList.add('intro-lock');
  intro.classList.remove('exit');
  typed.textContent = "";
  fill.style.width = "0%";
  sub.textContent = "Tap anywhere on the screen to enter...";

  let raf, timers = [], done = false;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  // Play video in a smooth loop at slower speed
  if (video) {
    video.currentTime = 0;
    video.loop = true;
    video.playbackRate = 0.65; // Adjust lower (e.g., 0.5) if still too fast, or 1.0 for normal speed
    video.oncanplay = () => video.classList.add('ready');
    video.play().catch(() => {});
  }

  // Fallback canvas only shows if video is not loaded yet
  const start = performance.now();
  function drawIntro(now) {
    if (done) return;
    if (video && video.classList.contains('ready')) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      return;
    }
    const t = (now - start) / 1000;
    const w = innerWidth, h = innerHeight;
    const cx = w / 2, cy = h * 0.36;
    ctx.clearRect(0, 0, w, h);

    const R = 76;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.9);
    ctx.strokeStyle = 'rgba(0, 217, 255, 0.85)'; ctx.lineWidth = 3;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(0, 0, R, a, a + 0.42); ctx.stroke();
    }
    ctx.restore();
    raf = requestAnimationFrame(drawIntro);
  }
  raf = requestAnimationFrame(drawIntro);

  const finish = () => {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    intro.removeEventListener('click', finish);
    intro.removeEventListener('touchstart', finish);
    video && video.pause();
    intro.classList.add('exit');
    document.body.classList.remove('intro-lock');
  };

  // Exit ONLY when user touches/clicks the screen or Skip button
  document.getElementById('im-skip').onclick = (e) => { e.stopPropagation(); finish(); };
  intro.addEventListener('click', finish);
  intro.addEventListener('touchstart', finish, { passive: true });

  // Type out the greeting cleanly while the video keeps playing
  timers.push(setTimeout(() => {
    let i = 0;
    const step = () => {
      if (i <= msg.length) {
        typed.textContent = msg.slice(0, i);
        fill.style.width = `${(i / msg.length) * 100}%`;
        i++;
        timers.push(setTimeout(step, 55));
      } else {
        sub.textContent = "Touch anywhere to enter portfolio";
      }
    };
    step();
  }, 400));
}

playIntro();
document.getElementById('replay-intro').onclick = () => {
  scrollTo({ top: 0, behavior: 'instant' });
  playIntro();
};

// ===== TOAST & CLIPBOARD =====
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}
function copyToClipboard(text, label) {
  const area = document.createElement('textarea');
  area.value = text;
  document.body.appendChild(area);
  area.select();
  showToast(document.execCommand('copy') ? label + ' copied' : 'Copy failed');
  area.remove();
}

const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const press = (buttons, on) => buttons.forEach(b => b.setAttribute('aria-pressed', b === on));

// Menu & Scroll Spy
$('#menu-btn').onclick = () => $('#menu-btn').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
$$('#nav a').forEach(a => a.onclick = () => $('#nav').classList.remove('open'));
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('#nav a').forEach(a => a.classList.toggle('here', a.hash === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

// Filters
$$('[data-f]').forEach(b => b.onclick = () => {
  press($$('[data-f]'), b);
  $$('.project').forEach(p => p.hidden = b.dataset.f !== 'all' && p.dataset.group !== b.dataset.f);
});
$$('[data-s]').forEach(b => b.onclick = () => {
  press($$('[data-s]'), b);
  $$('.skill').forEach(k => k.hidden = b.dataset.s !== 'all' && k.dataset.cat !== b.dataset.s);
});
$('#toggle-all').onclick = e => {
  const list = [...$$('.project')].filter(p => !p.hidden);
  const open = list.some(p => !p.open);
  list.forEach(p => p.open = open);
  e.target.textContent = open ? 'Close all' : 'Open all';
};

// About tabs
const tabs = $$('[role=tab]');
tabs.forEach(t => t.onclick = () => tabs.forEach(o => {
  o.setAttribute('aria-selected', o === t);
  $('#' + o.getAttribute('aria-controls')).hidden = o !== t;
}));

// Resumes
$$('[data-r]').forEach(b => b.onclick = () => {
  press($$('[data-r]'), b);
  ['vlsi', 'bba'].forEach(k => $('#resume-content-' + k).hidden = k !== b.dataset.r);
});
$('#print-btn').onclick = () => window.print();
$('#copy-resume').onclick = () => copyToClipboard("Gowravam Sandeep Kumar — B.Tech EEE, RGUKT Srikakulam (2024–2028) | sandeepgowravam@gmail.com | +91 6300354369", "Resume info");

// Contact
$$('[data-copy]').forEach(b => b.onclick = () => copyToClipboard(b.dataset.copy, b.dataset.label));
$('#copy-bio').onclick = () => copyToClipboard("Gowravam Sandeep Kumar is a B.Tech EEE student at RGUKT Srikakulam (2024–2028) bridging Digital VLSI/FPGA architecture with operations leadership.", "Short bio");
$('#contact-form').addEventListener('input', () => {
  $('#count').textContent = $('#contact-message').value.length + ' / 600';
});
$('#contact-form').onsubmit = e => {
  e.preventDefault();
  const topic = e.target.querySelector('[name=topic]:checked').value;
  const name = $('#contact-name').value.trim();
  const email = $('#contact-email').value.trim();
  const msg = $('#contact-message').value.trim();
  const text = `Hello Sandeep,\n\n*Topic:* ${topic}\n*Name:* ${name}\n*Email:* ${email}\n\n*Message:*\n${msg}`;
  const url = `https://wa.me/916300354369?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener');
  showToast('Opening WhatsApp...');
};
$('#print-btn').onclick = () => {
  const box = $('#resume-box');
  if (box) box.open = true;
  window.print();
};

// Ambient Blue Iron Man HUD Rings Canvas (Zero Waveforms)
(function () {
  const c = $('#hud-canvas'), ctx = c.getContext('2d');
  let a = 0;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function draw() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    const cx = innerWidth * 0.8, cy = innerHeight * 0.38, r = Math.min(innerWidth, innerHeight) * 0.32;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
    ctx.strokeStyle = 'rgba(0, 217, 255, 0.16)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 1.45); ctx.stroke();
    ctx.rotate(-a * 2.2);
    ctx.strokeStyle = 'rgba(126, 238, 255, 0.12)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, Math.PI * 1.2); ctx.stroke();
    ctx.restore();
    a += 0.0045;
    requestAnimationFrame(draw);
  }
  addEventListener('resize', resize); resize(); draw();
})();

// Scroll Reveal
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
}), { threshold: 0.05 });
$$('main section:not(.hero)').forEach(s => { s.classList.add('reveal'); seen.observe(s); });

// Photo fallbacks & scroll progress
['#photo', '.logo img'].forEach(sel => {
  const img = $(sel);
  if (!img || !img.dataset.fallback) return;
  const next = img.dataset.fallback.split(' ');
  const tryNext = () => next.length ? img.src = next.shift() : img.remove();
  img.addEventListener('error', tryNext);
  if (img.complete && !img.naturalWidth) tryNext();
});
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $('#to-top').hidden = scrollY < innerHeight;
}, { passive: true });
$('#to-top').onclick = () => scrollTo({ top: 0 });
$('#year').textContent = new Date().getFullYear();
