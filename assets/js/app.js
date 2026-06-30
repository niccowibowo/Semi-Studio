/*
  assets/js/app.js
  - Minimal JavaScript for accessible interactions:
    - Mobile hamburger toggle (aria updates)
    - Smooth scrolling for internal anchors
    - Close mobile nav on ESC or navigation
*/

(function () {
  const body = document.body;
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  // Toggle mobile nav visibility and aria attributes
  function toggleNav() {
    const open = body.classList.toggle('nav-open');
    if (hamburger) hamburger.setAttribute('aria-expanded', String(open));
    if (mobileNav) mobileNav.setAttribute('aria-hidden', String(!open));

    const bars = hamburger && hamburger.querySelector('.bars');
    if (!bars) return;

    if (open) {
      // transform main bar to a rotated state to hint "close"
      bars.style.transform = 'rotate(45deg)';
      bars.style.background = 'transparent';
      // add pseudo-element transforms via class if needed in the future
    } else {
      bars.style.transform = 'rotate(0)';
      bars.style.background = '';
    }
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleNav);
  }

  // Close mobile nav when a mobile link is clicked
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      if (body.classList.contains('nav-open')) toggleNav();
    });
  });

  // Smooth scroll for internal anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // close mobile nav after navigation on small screens
          if (window.innerWidth <= 720 && body.classList.contains('nav-open')) {
            setTimeout(toggleNav, 300);
          }
        }
      }
    });
  });

  // Optional: close mobile nav on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains('nav-open')) toggleNav();
  });
})();
