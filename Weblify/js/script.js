/* ═══════════════════════════════════════════════════════════
   WEBLIFY — Global JavaScript
   Included at bottom of every page via <script src="js/script.js">
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ══════════ INIT — PAGE LOAD FADE-IN ══════════ */
window.addEventListener('DOMContentLoaded', () => {
  document.body.classList.remove('page-loading');
  document.body.classList.add('page-loaded');
});

// Ensure body starts in the loading state (guarded
// — avoids visible flash if DOMContentLoaded already fired)
if (document.readyState === 'complete') {
  document.body.classList.add('page-loaded');
} else {
  document.body.classList.add('page-loading');
}


/* ══════════ NAVBAR SCROLL ══════════ */
const navbar = document.getElementById('navbar');
const _onScroll = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
};
window.addEventListener('scroll', _onScroll, { passive: true });
_onScroll(); // trigger once on load


/* ══════════ MOBILE MENU ══════════ */
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu  = document.getElementById('mobile-menu');
let menuOpen = false;

window.closeMobile = () => { menuOpen = false; _renderMenu(); };
window.toggleMobile = () => { menuOpen = !menuOpen; _renderMenu(); };

menuToggle && menuToggle.addEventListener('click', window.toggleMobile);

function _renderMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.toggle('closed', !menuOpen);
  menuToggle?.setAttribute('aria-expanded', String(menuOpen));
  document.body.style.overflow = menuOpen ? 'hidden' : '';
}


/* ══════════ SCROLL REVEAL ══════════ */
const reveals = document.querySelectorAll('.reveal');
const revealIO = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealIO.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
);
reveals.forEach(el => revealIO.observe(el));


/* ══════════ ALLOW LINE-THROUGH FOR FAQ ICON ══════════ */
// The FAQ chevron is drawn using <line> or rotated X;
// This allows the path/stroke to stay sharp during rotation.
document.querySelectorAll('.faq-question').forEach(q => {
  q.style.transition = 'color 0.2s ease';
});


/* ══════════ FAQ ACCORDION ══════════ */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item   = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    // close all others (single-open accordion)
    document.querySelectorAll('.faq-item.open').forEach(openItem => {
      openItem.classList.remove('open');
    });
    if (!isOpen) item.classList.add('open');
  });
});


/* ══════════ HERO MOCKUP TILT ══════════ */
const heroMockupInner = document.getElementById('hero-mockup-inner');
if (heroMockupInner) {
  const heroSection = document.getElementById('home') ||
    heroMockupInner.closest('section');
  heroSection?.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const mx   = (e.clientX - rect.left) / rect.width;
    const my   = (e.clientY - rect.top)  / rect.height;
    const rx   = (my - 0.5) * 6;
    const ry   = (mx - 0.5) * -8;
    heroMockupInner.style.transform =
      `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  heroSection?.addEventListener('mouseleave', () => {
    heroMockupInner.style.transform =
      'perspective(1200px) rotateX(2deg) rotateY(0deg)';
  });
}


/* ══════════ TILT CARDS ══════════ */
document.querySelectorAll('.card-3d').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const r  = card.getBoundingClientRect();
    const mx = (e.clientX - r.left) / r.width;
    const my = (e.clientY - r.top)  / r.height;
    const ry = (mx - 0.5) * 5;
    const rx = (my - 0.5) * -4;
    card.style.transform = `translateY(-8px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});


/* ══════════ SMOOTH ANCHOR SCROLL ══════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const id = this.getAttribute('href');
    if (id === '#' || id === '#!') return;
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      const offset = 80;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


/* ══════════ CONTACT FORM HANDLER ══════════ */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fields = ['cf-name','cf-email','cf-type','cf-msg'];
    let allGood  = true;

    fields.forEach(id => {
      const el = document.getElementById(id);
      if (!el?.value.trim()) {
        allGood = false;
        el.style.borderColor = 'rgba(225,29,72,0.6)';
      } else {
        el.style.borderColor = '';
      }
    });

    if (!allGood) return;
    _showToast("Message sent! We'll get back to you within 24 hours.");
    form.reset();
  });

  // live border correction on input
  form.querySelectorAll('.input-glow').forEach(inp => {
    inp.addEventListener('input', () => { inp.style.borderColor = ''; });
  });
}


/* ══════════ TOAST NOTIFICATION ══════════ */
function _showToast(text) {
  const existing = document.querySelector('.weblify-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'weblify-toast fixed bottom-6 right-6 z-[999] glass-strong ' +
                    'px-6 py-4 rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.5)] ' +
                    'text-sm font-body text-white max-w-xs transition-opacity duration-400';
  toast.setAttribute('role', 'status');
  toast.textContent = text;
  document.body.appendChild(toast);

  // trigger reflow so transition fires
  requestAnimationFrame(() => { toast.style.opacity = '1'; });

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 4500);
}


/* ══════════ GLOW-ORB VISIBILITY ══════════ */
const orbObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      entry.target.style.transition = 'opacity 1.5s ease';
      entry.target.style.opacity    = entry.isIntersecting ? '1' : '0.25';
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll('.glow-orb').forEach(o => orbObserver.observe(o));


/* ══════════ SUBTLE PARALLAX ON PAGE-HERO ══════════ */
document.querySelectorAll('.page-hero').forEach(hero => {
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const mx   = (e.clientX - rect.left) / rect.width  - 0.5;
    const my   = (e.clientY - rect.top)  / rect.height - 0.5;
    hero.querySelectorAll('.glow-orb').forEach((orb, i) => {
      const depth = (i + 1) * 8;
      orb.style.transform = `translate(${mx * depth}px, ${my * depth}px)`;
    });
  });
  hero.addEventListener('mouseleave', () => {
    hero.querySelectorAll('.glow-orb').forEach(orb => { orb.style.transform = ''; });
  });
});
