
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('open'));
  if (nav) nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

  // Single-page active section navigation.
  const navLinks = [...document.querySelectorAll('#mainNav a[href^="#"]')];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
        }
      });
    }, {rootMargin: '-25% 0px -65% 0px'});
    sections.forEach(section => observer.observe(section));
  }

  // Evidence lightbox: click any report image in the Autopsy activity.
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox && (lightbox.querySelector('img') || lightbox.querySelector('.lightbox-image'));
  const close = lightbox && lightbox.querySelector('.lightbox-close, [data-close]');
  document.querySelectorAll('#activity-2 .report-content img').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      if (!lightbox) return;
      if (lightboxImg) lightboxImg.src = img.currentSrc || img.src;
      lightbox.classList.add('open','active');
      document.body.classList.add('lightbox-open');
    });
  });
  if (close && lightbox) close.addEventListener('click', () => {
    lightbox.classList.remove('open','active'); document.body.classList.remove('lightbox-open');
  });
  if (lightbox) lightbox.addEventListener('click', e => {
    if (e.target === lightbox) { lightbox.classList.remove('open','active'); document.body.classList.remove('lightbox-open'); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox) { lightbox.classList.remove('open','active'); document.body.classList.remove('lightbox-open'); }
  });
});
