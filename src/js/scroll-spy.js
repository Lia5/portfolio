// Highlights the nav link of the section currently in the middle of the viewport.
export function initScrollSpy() {
  if (!('IntersectionObserver' in window)) return;

  const links = new Map();
  document.querySelectorAll('.site-nav a[href^="#"]').forEach((a) => {
    links.set(a.getAttribute('href').slice(1), a);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = links.get(entry.target.id);
        if (!link || !entry.isIntersecting) return;
        links.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );

  document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));
}
