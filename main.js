/* ═══════════════════════════════════════════════
   Sere Innovations — main.js
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Scroll reveal ──
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => revealObs.observe(el));

  // ── Nav shadow on scroll ──
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // ── Mobile menu ──
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  document.querySelectorAll('.mobile-link').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // ── Feature cards: staggered entrance ──
  const featureCards = document.querySelectorAll('.feature-card');
  const fcObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      featureCards.forEach((card, i) => {
        setTimeout(() => card.classList.add('visible'), i * 70);
      });
      fcObs.disconnect();
    }
  }, { threshold: 0.08 });
  if (featureCards.length) fcObs.observe(featureCards[0]);

  // ── Phone input: digits only ──
  const phoneInput = document.querySelector('.cta-input');
  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
    });
  }

  // ── CTA button: whatsapp / mailto handler ──
  const ctaBtn = document.getElementById('ctaCallBtn');
  if (ctaBtn && phoneInput) {
    ctaBtn.addEventListener('click', (e) => {
      const num = phoneInput.value.trim();
      if (num.length > 0 && num.length < 10) {
        e.preventDefault();
        phoneInput.style.borderColor = 'var(--amber-glow)';
        phoneInput.focus();
        setTimeout(() => { phoneInput.style.borderColor = ''; }, 1600);
      }
    });
  }

  // ── Smooth active nav link highlight ──
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const activeObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === '#' + entry.target.id
            ? 'var(--green-dark)'
            : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => activeObs.observe(s));

});
