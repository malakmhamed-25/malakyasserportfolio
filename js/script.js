/**
 * Malak Yasser Portfolio — script.js
 * Features: dark/light toggle, mobile nav, scroll animations,
 *           active nav highlighting, skill bar animation,
 *           contact form, back-to-top button.
 */

/* =========================================
   1. THEME TOGGLE (Dark / Light)
   ========================================= */
const html         = document.documentElement;
const themeToggle  = document.getElementById('themeToggle');
const THEME_KEY    = 'malak-portfolio-theme';

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
}

// Load saved preference or default to dark
(function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(saved === 'light' ? 'light' : 'dark');
})();

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});


/* =========================================
   2. MOBILE NAVIGATION
   ========================================= */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('active');
  navMenu.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
});

// Close menu on nav link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Close menu on outside click
document.addEventListener('click', e => {
  if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  }
});


/* =========================================
   3. NAVBAR: scroll shadow + active link
   ========================================= */
const navbar   = document.getElementById('navbar');
const sections = Array.from(document.querySelectorAll('section[id]'));
const navLinks = Array.from(document.querySelectorAll('.nav-link'));

function updateNav() {
  // Scroll shadow
  navbar.classList.toggle('scrolled', window.scrollY > 10);

  // Active section highlight
  const scrollMid = window.scrollY + window.innerHeight * 0.4;
  let active = sections[0];
  sections.forEach(sec => {
    if (sec.offsetTop <= scrollMid) active = sec;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${active.id}`);
  });

  // Back-to-top button
  backToTop.classList.toggle('visible', window.scrollY > 400);
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();


/* =========================================
   4. SCROLL REVEAL ANIMATION
   ========================================= */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // fire once
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));


/* =========================================
   5. SKILL BAR ANIMATION
   ========================================= */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

skillFills.forEach(fill => skillObserver.observe(fill));


/* =========================================
   6. SMOOTH SCROLL (for older browsers)
   ========================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 16;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* =========================================
   7. CONTACT FORM (front-end only)
   ========================================= */
const contactForm   = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  // Simple field validation
  const fields  = contactForm.querySelectorAll('[required]');
  let   valid   = true;
  fields.forEach(field => {
    field.style.borderColor = '';
    if (!field.value.trim()) {
      field.style.borderColor = '#f87171';
      valid = false;
    }
  });
  if (!valid) return;

  // Log to console (backend integration needed to send)
  const data = Object.fromEntries(new FormData(contactForm));
  console.log('[Contact Form] Submitted (front-end only):', data);

  // Show success message
  formSuccess.classList.add('show');
  contactForm.reset();

  setTimeout(() => formSuccess.classList.remove('show'), 5000);
});


/* =========================================
   8. BACK TO TOP BUTTON
   ========================================= */
const backToTop = document.getElementById('backToTop');

backToTop.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* =========================================
   9. NAVBAR CLOSE ON ESCAPE KEY
   ========================================= */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navMenu.classList.contains('open')) {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});
