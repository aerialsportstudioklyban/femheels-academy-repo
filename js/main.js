// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Nav dropdown (Kurse +)
document.querySelectorAll('.nav-item-row').forEach((toggle) => {
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = toggle.closest('.nav-item');
    const isOpen = item.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
});
document.addEventListener('click', (e) => {
  document.querySelectorAll('.nav-item.is-open').forEach((item) => {
    if (!item.contains(e.target)) {
      item.classList.remove('is-open');
      item.querySelector('.nav-item-row')?.setAttribute('aria-expanded', 'false');
    }
  });
});

// Cookie consent
(() => {
  const STORAGE_KEY = 'cookieConsent';
  const banner = document.getElementById('cookieBanner');
  const acceptBtn = document.getElementById('cookieAccept');
  const declineBtn = document.getElementById('cookieDecline');
  const settingsLinks = document.querySelectorAll('.cookie-settings-link');
  if (!banner) return;

  const loadGatedContent = () => {
    document.querySelectorAll('iframe[data-src]').forEach((frame) => {
      if (!frame.getAttribute('src')) frame.setAttribute('src', frame.dataset.src);
      frame.parentElement?.querySelector('.cookie-map-hint')?.remove();
    });
  };
  const showBanner = () => banner.classList.add('is-visible');
  const hideBanner = () => banner.classList.remove('is-visible');

  const consent = localStorage.getItem(STORAGE_KEY);
  if (consent === 'accepted') {
    loadGatedContent();
  } else if (consent !== 'declined') {
    showBanner();
  }

  acceptBtn?.addEventListener('click', () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    loadGatedContent();
    hideBanner();
  });
  declineBtn?.addEventListener('click', () => {
    localStorage.setItem(STORAGE_KEY, 'declined');
    hideBanner();
  });
  settingsLinks.forEach((link) => link.addEventListener('click', showBanner));
})();

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}
