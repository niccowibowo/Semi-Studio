/* =========================================================
   SEMI KREATIF — script.js
   GSAP + ScrollTrigger driven interactions.
   ========================================================= */

gsap.registerPlugin(ScrollTrigger);

/* ---------- split hero words: initial hidden state ---------- */
document.querySelectorAll('#home .word').forEach((w) => {
  w.style.opacity = 0;
  w.style.transform = 'translateY(110%)';
  w.style.filter = 'blur(10px)';
});

/* ---------- custom cursor ---------- */
const curDot = document.getElementById('curDot');
const curRing = document.getElementById('curRing');
let mx = window.innerWidth / 2,
  my = window.innerHeight / 2,
  rx = mx,
  ry = my;

window.addEventListener('mousemove', (e) => {
  mx = e.clientX;
  my = e.clientY;
  curDot.style.left = mx + 'px';
  curDot.style.top = my + 'px';
});

gsap.ticker.add(() => {
  rx += (mx - rx) * 0.16;
  ry += (my - ry) * 0.16;
  curRing.style.left = rx + 'px';
  curRing.style.top = ry + 'px';
});

document.querySelectorAll('a, button, .card').forEach((el) => {
  el.addEventListener('mouseenter', () => curRing.classList.add('cur-grow'));
  el.addEventListener('mouseleave', () => curRing.classList.remove('cur-grow'));
});

/* ---------- magnetic buttons ---------- */
document.querySelectorAll('.magnetic').forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    gsap.to(btn, { x: x * 0.3, y: y * 0.4, duration: 0.5, ease: 'power3.out' });
  });
  btn.addEventListener('mouseleave', () =>
    gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' })
  );
});

/* ---------- intro timeline (hero reveal on load) ---------- */
window.addEventListener('load', () => {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.to('#home .word', {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    duration: 1.1,
    stagger: 0.06,
  }).to('.hero-in', { opacity: 1, duration: 1, stagger: 0.12 }, '-=0.6');
});

/* ---------- scroll reveals ---------- */
gsap.utils.toArray('.reveal').forEach((el) => {
  gsap.fromTo(
    el,
    { opacity: 0, y: 40, filter: 'blur(6px)' },
    {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' },
    }
  );
});

/* subtle parallax on background wordmark */
gsap.to('.wordmark', {
  yPercent: -8,
  ease: 'none',
  scrollTrigger: {
    trigger: '#contact',
    start: 'top bottom',
    end: 'bottom bottom',
    scrub: true,
  },
});

/* ---------- scroll progress bar ---------- */
const progress = document.getElementById('progress');
ScrollTrigger.create({
  trigger: document.body,
  start: 'top top',
  end: 'bottom bottom',
  onUpdate: (self) => (progress.style.width = self.progress * 100 + '%'),
});

/* ---------- hamburger / fullscreen menu ---------- */
const menuBtn = document.getElementById('menuBtn');
const overlay = document.getElementById('menu-overlay');
const barTop = document.getElementById('barTop');
const barBot = document.getElementById('barBot');
let menuOpen = false;

function openMenu() {
  menuOpen = true;
  overlay.classList.add('open');
  menuBtn.setAttribute('aria-expanded', 'true');
  gsap.to(barTop, { rotate: 45, y: 3.5, duration: 0.4, ease: 'power3.inOut' });
  gsap.to(barBot, { rotate: -45, y: -3.5, duration: 0.4, ease: 'power3.inOut' });
  gsap.to(overlay, { opacity: 1, duration: 0.5, ease: 'power2.out' });
  gsap.to('.menu-item', {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    duration: 0.9,
    stagger: 0.08,
    delay: 0.15,
    ease: 'expo.out',
  });
}

function closeMenu() {
  menuOpen = false;
  menuBtn.setAttribute('aria-expanded', 'false');
  gsap.to(barTop, { rotate: 0, y: 0, duration: 0.4, ease: 'power3.inOut' });
  gsap.to(barBot, { rotate: 0, y: 0, duration: 0.4, ease: 'power3.inOut' });
  gsap.to('.menu-item', {
    opacity: 0,
    y: 24,
    filter: 'blur(8px)',
    duration: 0.4,
    ease: 'power2.in',
  });
  gsap.to(overlay, {
    opacity: 0,
    duration: 0.5,
    delay: 0.1,
    ease: 'power2.in',
    onComplete: () => overlay.classList.remove('open'),
  });
}

menuBtn.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()));

/* ---------- page-transition wipe on internal nav ---------- */
document.querySelectorAll('[data-menu-link]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    closeMenu();

    const wipe = document.getElementById('wipe');
    gsap
      .timeline()
      .set(wipe, { yPercent: 101 })
      .to(wipe, { yPercent: 0, duration: 0.5, ease: 'power3.inOut' })
      .call(() => target.scrollIntoView({ behavior: 'instant' }))
      .to(wipe, { yPercent: -101, duration: 0.5, ease: 'power3.inOut', delay: 0.05 });
  });
});
