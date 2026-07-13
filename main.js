const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.animate').forEach((el) => observer.observe(el));

/* ─── HAMBURGER MENU ─── */
const hamburger = document.querySelector('.hamburger');
const drawer    = document.querySelector('.nav-drawer');
const overlay   = document.querySelector('.nav-overlay');

function openMenu() {
  drawer.classList.add('is-open');
  overlay.classList.add('is-open');
  hamburger.setAttribute('aria-expanded', 'true');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  drawer.classList.remove('is-open');
  overlay.classList.remove('is-open');
  hamburger.setAttribute('aria-expanded', 'false');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  drawer.classList.contains('is-open') ? closeMenu() : openMenu();
});

overlay.addEventListener('click', closeMenu);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});

drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

document.querySelector('.nav-drawer-close').addEventListener('click', closeMenu);
