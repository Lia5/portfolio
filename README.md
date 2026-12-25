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
index.html, cases.html  Vite entry points, English (content comes from the template)
uk/                     the same entry points for Ukrainian
plugins/i18n-pages.js   renders every page in every language (locales and pages are listed here)
src/
  pages/                Handlebars templates: one .hbs per page, shared by all languages
    partials/           head, header (with the language switcher), footer, case card
  i18n/
    shared.json         language-neutral data: contacts, list of WordPress sites
    en/, uk/            texts: common.json + one file per page (index.json, cases.json)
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

## Languages

English lives in the site root, Ukrainian in `/uk/`. Both are built from the same templates,
so markup is edited once in `src/pages/`, and texts in `src/i18n/<lang>/`.

- **Changing a text:** edit the same key in `src/i18n/en/…` and `src/i18n/uk/…`. Values may
  contain HTML (`<strong>`, `<code>`, `&amp;`). A key that is missing in one language fails the build.
- **Adding a case study:** add an object to the `cases` array in both `cases.json` files.
- **Adding a language:** add it to `LOCALES` in `plugins/i18n-pages.js`, copy `src/i18n/en/`
  to `src/i18n/<lang>/` and translate, then create `<lang>/index.html` and `<lang>/cases.html`
  (copies of the root entry files).

Adding a section: markup in `src/pages/index.hbs`, texts in both `index.json` files, a new partial
in `src/styles/sections/`, and one `@use` line in `main.scss`. Colors and sizes live in
`src/styles/base/_tokens.scss`, breakpoints in `src/styles/abstracts/_breakpoints.scss`
(`@include up(md) { … }`).

## Deploy

Pushing to `main` builds the site and publishes `dist/` to GitHub Pages via
`.github/workflows/deploy.yml` (repo **Settings → Pages → Source: GitHub Actions**).
