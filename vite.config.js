import { defineConfig } from 'vite';
import i18nPages, { pageInputs } from './plugins/i18n-pages.js';

export default defineConfig({
  // Relative base: the build works on GitHub Pages (/portfolio/) and on any other path.
  base: './',
  // Renders every page in every language from src/pages/*.hbs and src/i18n/.
  plugins: [i18nPages()],
  server: {
    port: 7173,
    // Fail instead of silently picking another port when 7173 is busy.
    strictPort: true,
  },
  build: {
    // One entry per page and language: index.html, cases.html, uk/index.html, uk/cases.html.
    rolldownOptions: {
      input: pageInputs(),
    },
  },
  dev: {
    // Show the original .scss file and line in browser DevTools.
    sourcemap: { css: true },
  },
});
