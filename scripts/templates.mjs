import { categories, escape as e } from './content.mjs';

const mark = '<span class="brand-mark" aria-hidden="true">DL</span>';
const compass = '<span class="compass" aria-hidden="true">✳</span>';
const number = (value) => String(value).padStart(2, '0');

export function templates({ lang, copy, contact, url, asset, link, origin }) {
  const localized = (path = '') => (lang === 'en' ? 'en/' : '') + path;
  const href = (path = '') => url(localized(path));
  const nav = [['projects/', copy.projects], ['about/', copy.about], ['media/', copy.media]];
  const contactLinks = contact.map((item) => '<a href="' + e(link(item.href)) + '">' + e(item.label) + '</a>').join('');
  const category = (value) => categories[value][lang];
  const heroImage = asset(copy.hero.image);

  function frame({ title, description, path = '', section = '', image, body }) {
    const other = lang === 'en' ? 'zh' : 'en';
    const alternates = origin ? ['zh', 'en'].map((language) =>
      '<link rel="alternate" hreflang="' + language + '" href="' +
      e(origin + url((language === 'en' ? 'en/' : '') + path)) + '">').join('') : '';
    const tag = (property, data) => '<meta property="' + property + '" content="' + e(data) + '">';
    return '<!doctype html>\n<html lang="' + (lang === 'zh' ? 'zh-CN' : 'en') + '"><head>' +
      '<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<meta name="theme-color" content="#f3f6f1"><title>' + e(title) + '</title>' +
      '<meta name="description" content="' + e(description) + '">' +
      tag('og:title', title) + tag('og:description', description) + tag('og:type', 'website') +
      (origin ? '<link rel="canonical" href="' + e(origin + href(path)) + '">' +
        tag('og:url', origin + href(path)) + tag('og:image', new URL(image || heroImage, origin).href) : '') +
      alternates + '<link rel="stylesheet" href="' + url('site.css') + '">' +
      '<link rel="icon" href="' + asset('favicon.png') + '" type="image/png">' +
      '<script defer src="' + url('site.js') + '"></script></head><body>' +
      '<a class="skip" href="#main">' + e(copy.skip) + '</a>' +
      '<header class="site-header"><div class="wrap header-row">' +
      '<a class="brand" href="' + href() + '">' + mark + '<span>' + e(copy.name) + '</span></a>' +
      '<nav class="main-nav" aria-label="' + e(copy.nav) + '">' +
      nav.map(([path, name]) => '<a' + (section === path ? ' aria-current="page"' : '') + ' href="' + href(path) + '">' + e(name) + '</a>').join('') +
      '</nav><a class="language" lang="' + other + '" href="' + url((other === 'en' ? 'en/' : '') + path) + '">' + e(copy.switch) + '</a>' +
      '</div></header><main id="main">' + body + '</main>' +
      '<footer class="site-footer"><div class="wrap footer-row"><div><a class="brand" href="' + href() + '">' +
      mark + '<span>' + e(copy.name) + '</span></a><div class="footer-detail">© ' + e(copy.fullName) + '</div></div>' +
      '<nav class="contact-links" aria-label="' + e(copy.contact) + '">' + contactLinks +
      '</nav></div></footer></body></html>\n';
  }

  function thumb(project) {
    return project.cover
      ? '<img class="card-image" src="' + e(project.cover) + '" alt="' + e(project.coverAlt) + '" loading="lazy" decoding="async">'
      : '<div class="card-placeholder" aria-hidden="true"><span>' + e(category(project.category)) +
        '</span><i></i><i></i></div>';
  }

  function card(project) {
    return '<li class="project-card" data-category="' + e(project.category) + '"><a href="' +
      href('projects/' + project.slug + '/') + '"><div class="card-visual">' + thumb(project) + '</div><div class="card-body">' +
      '<div class="card-meta"><span>' + e(category(project.category)) + '</span>' +
      (project.year ? '<span>' + e(project.year) + '</span>' : '') + '</div>' +
      '<h3 lang="' + project.lang + '">' + e(project.title) + '</h3>' +
      '<p lang="' + project.lang + '">' + e(project.summary) + '</p></div></a></li>';
  }

  function home(featured) {
    return frame({ title: copy.name + ' · ' + copy.role, description: copy.hero.description, body:
      '<div class="wrap home-top"><section class="hero"><div class="hero-copy">' +
      '<p class="hero-kicker">' + compass + '<span>' + e(copy.hero.kicker) + '</span></p>' +
      '<h1>' + e(copy.name) + '</h1><p class="hero-role">' + e(copy.role) + '</p>' +
      '<p class="hero-description">' + e(copy.hero.description) + '</p>' +
      '<div class="hero-actions"><a class="button primary" href="' + href('projects/') + '">' + e(copy.viewProjects) +
      '</a><a class="button secondary" href="' + href('about/') + '">' + e(copy.about) + '</a></div></div>' +
      '<figure class="hero-figure"><img src="' + heroImage + '" alt="' + e(copy.hero.alt) + '" fetchpriority="high">' +
      '<figcaption>' + e(copy.hero.caption) + '</figcaption></figure></section>' +
      (featured.length ? '<section class="featured" aria-labelledby="featured"><div class="section-heading">' +
        '<h2 id="featured">' + e(copy.selected) + '</h2><a class="text-link" href="' +
        href('projects/') + '">' + e(copy.allProjects) + '</a></div><ul class="project-grid">' + featured.map(card).join('') +
        '</ul></section>' : '') +
      '<section class="home-more"><div><h2>' + e(copy.media) + '</h2><p>' + e(copy.mediaDescription) + '</p></div>' +
      '<a class="button secondary" href="' + href('media/') + '">' + e(copy.browseMedia) + '</a></section></div>',
    });
  }

  function archive(items) {
    const counts = Object.fromEntries(Object.keys(categories).map((key) => [key, items.filter((p) => p.category === key).length]));
    const filter = (id, title, count) =>
      '<button type="button" data-filter="' + id + '" aria-pressed="' + (id === 'all') + '">' + e(title) +
      ' <span aria-hidden="true">' + number(count) + '</span></button>';
    return frame({ title: copy.projects + ' · ' + copy.name, path: 'projects/', section: 'projects/', description: copy.archiveDescription, body:
      '<div class="wrap archive-page"><header class="page-heading"><h1>' + e(copy.projects) + '</h1><p>' +
      e(copy.archiveDescription) + '</p></header><div class="filters" hidden aria-label="' + e(copy.filter) + '">' +
      filter('all', copy.all, items.length) + Object.entries(counts).filter(([, count]) => count > 0)
        .map(([id, count]) => filter(id, category(id), count)).join('') + '</div>' +
      '<ul class="project-grid archive-grid">' + items.map(card).join('') + '</ul></div>',
    });
  }

  function project(item) {
    return frame({ title: item.title + ' · ' + copy.name, path: 'projects/' + item.slug + '/', section: 'projects/',
      description: item.summary, image: item.cover, body:
      '<div class="wrap detail-page"><a class="text-link backlink" href="' + href('projects/') + '">' +
      e(copy.allProjects) + '</a><header class="page-heading project-heading" lang="' + item.lang + '">' +
      '<div class="project-category">' + e(category(item.category)) + (item.year ? ' <span>·</span> ' + e(item.year) : '') + '</div>' +
      '<h1>' + e(item.title) + '</h1><p>' + e(item.summary) + '</p></header>' +
      (item.cover ? '<figure class="detail-cover"><img src="' + e(item.cover) + '" alt="' + e(item.coverAlt) +
        '" fetchpriority="high"></figure>' : '') + '<article class="prose" lang="' + item.lang + '">' + item.html +
      '</article></div>',
    });
  }

  function article(section, data, html) {
    return frame({ title: data.title + ' · ' + copy.name, path: section + '/', section: section + '/',
      description: data.summary, body: '<div class="wrap detail-page">' +
      (section === 'about' ? '<header class="page-heading about-heading"><div><h1>' + e(data.title) + '</h1><p>' +
        e(data.summary) + '</p></div><img src="' + e(asset(copy.portrait)) + '" alt="' + e(copy.name) + '"></header>'
      : '<header class="page-heading"><h1>' + e(data.title) + '</h1><p>' + e(data.summary) + '</p></header>') +
      '<article class="prose">' + html + '</article></div>',
    });
  }

  return { home, archive, project, article };
}
