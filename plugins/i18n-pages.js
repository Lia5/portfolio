// Builds every page in every language from one Handlebars template and per-language JSON.
//
//   src/pages/<page>.hbs          markup, shared by all languages
//   src/pages/partials/*.hbs      head, header, footer, case card…
//   src/i18n/<lang>/common.json   texts used on every page
//   src/i18n/<lang>/<page>.json   texts of one page
//   src/i18n/shared.json          language-neutral data (available as `data`)
//
// The .html files in the project root and in uk/ are only entry points for Vite:
// their content is replaced by the rendered template.
import fs from 'node:fs';
import path from 'node:path';
import Handlebars from 'handlebars';

// Public address of the site: used for canonical, hreflang and og:url.
export const SITE_URL = 'https://lia5.github.io/portfolio/';

// The first locale is the default one and lives in the site root.
export const LOCALES = [
  { code: 'en', dir: '', label: 'EN', name: 'English', ogLocale: 'en_US' },
  { code: 'uk', dir: 'uk/', label: 'UA', name: 'Українська', ogLocale: 'uk_UA' },
];

export const PAGES = ['index', 'cases'];

// Entry points for the build: index.html, cases.html, uk/index.html, uk/cases.html.
export function pageInputs() {
  return LOCALES.flatMap((locale) => PAGES.map((page) => `${locale.dir}${page}.html`));
}

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

// "index" is served as the directory itself, other pages keep their file name.
const pageFile = (page) => (page === 'index' ? '' : `${page}.html`);

function resolvePage(root, filename) {
  const rel = path.relative(root, filename).split(path.sep).join('/');
  for (const locale of LOCALES) {
    for (const page of PAGES) {
      if (rel === `${locale.dir}${page}.html`) return { locale, page };
    }
  }
  return null;
}

function render(root, locale, page) {
  const pagesDir = path.join(root, 'src/pages');
  const i18nDir = path.join(root, 'src/i18n');

  // A fresh instance per render, so edited partials are always picked up in dev.
  const hbs = Handlebars.create();
  const partialsDir = path.join(pagesDir, 'partials');
  for (const file of fs.readdirSync(partialsDir)) {
    if (!file.endsWith('.hbs')) continue;
    hbs.registerPartial(path.basename(file, '.hbs'), fs.readFileSync(path.join(partialsDir, file), 'utf8'));
  }

  const isHome = page === 'index';
  // Path from the current page back to the site root ('' or '../').
  const toRoot = locale.dir ? '../' : '';

  const context = {
    lang: locale.code,
    ogLocale: locale.ogLocale,
    isHome,
    // Prefix for links to sections of the main page: "#about" there, "./#about" elsewhere.
    home: isHome ? '' : './',
    url: SITE_URL + locale.dir + pageFile(page),
    alternates: [
      ...LOCALES.map((l) => ({ hreflang: l.code, url: SITE_URL + l.dir + pageFile(page) })),
      { hreflang: 'x-default', url: SITE_URL + pageFile(page) },
    ],
    languages: LOCALES.map((l) => ({
      code: l.code,
      label: l.label,
      name: l.name,
      current: l.code === locale.code,
      // The same page in another language.
      href: toRoot + l.dir + pageFile(page) || './',
    })),
    data: readJson(path.join(i18nDir, 'shared.json')),
    t: {
      ...readJson(path.join(i18nDir, locale.code, 'common.json')),
      ...readJson(path.join(i18nDir, locale.code, `${page}.json`)),
    },
  };

  // noEscape: the JSON texts are our own and may contain HTML (<strong>, <code>, &amp;).
  const template = hbs.compile(fs.readFileSync(path.join(pagesDir, `${page}.hbs`), 'utf8'), {
    noEscape: true,
    strict: true, // a missing key fails the build instead of printing nothing
  });
  return template(context);
}

export default function i18nPages() {
  let root = process.cwd();

  return {
    name: 'i18n-pages',

    configResolved(config) {
      root = config.root;
    },

    // Templates and texts are not part of the module graph: reload the page when they change.
    configureServer(server) {
      const watched = [path.join(root, 'src/pages'), path.join(root, 'src/i18n')];
      const reload = (file) => {
        if (watched.some((dir) => file.startsWith(dir + path.sep))) {
          server.ws.send({ type: 'full-reload', path: '*' });
        }
      };
      server.watcher.on('change', reload);
      server.watcher.on('add', reload);
      server.watcher.on('unlink', reload);
    },

    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const target = resolvePage(root, ctx.filename);
        if (!target) return html;
        return render(root, target.locale, target.page);
      },
    },
  };
}
