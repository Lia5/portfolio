// Fade-in on scroll. Add a selector here to animate a new block.
const REVEAL_SELECTORS = [
  '.section h2',
  '.skill-card',
  '.job',
  '.project-card',
  '.sites-grid li',
  '.edu-card',
  '.github-cta',
];

export function initReveal() {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );

  document.querySelectorAll(REVEAL_SELECTORS.join(', ')).forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}
