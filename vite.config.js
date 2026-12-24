import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base: the build works on GitHub Pages (/portfolio/) and on any other path.
  base: './',
  dev: {
    // Show the original .scss file and line in browser DevTools.
    sourcemap: { css: true },
  },
});
