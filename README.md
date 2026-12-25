# Olena Portna — Portfolio

Personal portfolio of a Frontend Developer (Vue 3, TypeScript, React, WordPress).

**Live:** <a href="https://lia5.github.io/portfolio/">lia5.github.io/portfolio</a>

Built with [Vite](https://vite.dev) and SCSS.

## Development

```bash
npm install
npm run dev      # dev server with hot reload
npm run build    # production build → dist/
npm run preview  # serve the production build locally
```

## Structure

```
index.html              main page markup (Vite entry)
cases.html              case studies page (second Vite entry)
src/
  main.js               JS entry — wires up the modules below
  js/                   nav, header, scroll-spy, reveal
  assets/img/           screenshots (hashed and copied on build)
  styles/
    main.scss           SCSS entry — list of partials
    abstracts/          breakpoints + mixins (no CSS output)
    base/               tokens (CSS variables), element styles, utilities
    layout/             header, section, footer
    components/         button, tags, eyebrow
    sections/           one partial per page section
```

Adding a section: markup in `index.html`, a new partial in `src/styles/sections/`,
and one `@use` line in `main.scss`. Colors and sizes live in `src/styles/base/_tokens.scss`,
breakpoints in `src/styles/abstracts/_breakpoints.scss` (`@include up(md) { … }`).

## Deploy

Pushing to `main` builds the site and publishes `dist/` to GitHub Pages via
`.github/workflows/deploy.yml` (repo **Settings → Pages → Source: GitHub Actions**).
