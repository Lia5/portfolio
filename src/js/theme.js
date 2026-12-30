// Light / dark theme toggle.
// Colours live in CSS (light-dark() in src/styles/base/_tokens.scss); this module only
// sets data-theme on <html>. The saved choice is applied before the first paint by the
// inline script in src/pages/partials/head.hbs.
const STORAGE_KEY = 'theme';
const DEFAULT_THEME = 'light';
const THEMES = { light: 'dark', dark: 'light' }; // theme → the one the button switches to

// Private browsing or blocked storage must not break the page.
const storage = {
  get() {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  },
  set(theme) {
    try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* the choice lasts for this page only */ }
  },
};

export function initTheme() {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;

  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  // The button labels are translated in the markup (data-label-light / data-label-dark).
  const labels = { light: button.dataset.labelLight, dark: button.dataset.labelDark };

  const apply = (theme) => {
    root.dataset.theme = theme;
    button.setAttribute('aria-label', labels[THEMES[theme]]);
    // Browser UI colour follows the page background, read from CSS instead of repeated here.
    if (themeColor) themeColor.content = getComputedStyle(document.body).backgroundColor;
  };

  const saved = storage.get();
  apply(saved in THEMES ? saved : DEFAULT_THEME);

  button.addEventListener('click', () => {
    const next = THEMES[root.dataset.theme];
    storage.set(next);
    apply(next);
  });

  button.hidden = false;
}
