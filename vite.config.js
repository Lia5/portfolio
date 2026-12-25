import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base: the build works on GitHub Pages (/portfolio/) and on any other path.
  base: './',
  server: {
    port: 7173,
    // Fail instead of silently picking another port when 7173 is busy.
    strictPort: true,
  },
  build: {
    // Two pages: the one-page portfolio and the case studies.
    rolldownOptions: {
      input: ['index.html', 'cases.html'],
    },
  },
  dev: {
    // Show the original .scss file and line in browser DevTools.
    sourcemap: { css: true },
  },
});
