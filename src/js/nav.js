// Mobile menu: open/close on the burger button, close after a link is clicked.
export function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  // The button labels are translated in the markup (data-label-open / data-label-close).
  const { labelOpen, labelClose } = toggle.dataset;

  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? labelClose : labelOpen);
  };

  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') setOpen(false);
  });
}
