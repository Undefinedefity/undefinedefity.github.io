import { categories, escape as e } from './content.mjs';

const mark = '<span class="brand-mark" aria-hidden="true">DL</span>';
const compass = '<span class="compass" aria-hidden="true">✳</span>';
const number = (value) => String(value).padStart(2, '0');
const langCode = (lang) => lang === 'zh' ? 'zh-CN' : 'en';
const safeJsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

export function templates({ lang, copy, contact, openSource = [], url, asset, link, origin }) {
  const localized = (path = '') => (lang === 'en' ? 'en/' : '') + path;
  const href = (path = '') => url(localized(path));
  const nav = [['projects/', copy.projects], ['about/', copy.about], ['media/', copy.media]];
  const localizedText = (value) => typeof value === 'string' ? value : (value?.[lang] || value?.en || '');
  const contactLinks = contact.map((item) => '<a href="' + e(link(item.href)) + '">' + e(localizedText(item.label)) + '</a>').join('');
  const category = (value) => categories[value][lang];
  const heroImage = asset(copy.hero.image);
  const githubHref = contact.find((item) => /^https:\/\/github\.com\//i.test(item.href))?.href || 'https://github.com/Undefinedefity';
  const emailHref = contact.find((item) => /^mailto:/i.test(item.href))?.href || '';

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: lang === 'zh' ? '李岱峰' : 'Daifeng Li',
    alternateName: lang === 'zh' ? 'Daifeng Li' : '李岱峰',
    jobTitle: copy.role,
    url: origin ? origin + href() : undefined,
    email: emailHref || undefined,
    worksFor: { '@type': 'Organization', name: 'Galaxea' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Southern University of Science and Technology (SUSTech)' },
    sameAs: contact.map((item) => link(item.href)).filter((value) => /^https?:\/\//i.test(value)),
    knowsAbout: ['Robotics', 'Motion Control', 'Teleoperation', 'ROS 2', 'Imitation Learning', 'URDF'],
  };
  const jsonLdTag = '<script type="application/ld+json">' + safeJsonLd(personSchema) + '</script>';

  function frame({ title, description, path = '', section = '', image, body, canonical = true }) {
    const other = lang === 'en' ? 'zh' : 'en';
    const alternates = (origin && canonical) ? [
      ...['zh', 'en'].map((language) =>
        '<link rel="alternate" hreflang="' + language + '" href="' +
        e(origin + url((language === 'en' ? 'en/' : '') + path)) + '">'),
      '<link rel="alternate" hreflang="x-default" href="' + e(origin + url(path)) + '">',
    ].join('') : '';
    const ogImage = origin ? new URL(image || heroImage, origin).href : '';
    const tag = (property, data) => '<meta property="' + property + '" content="' + e(data) + '">';
    const meta = (name, data) => '<meta name="' + name + '" content="' + e(data) + '">';
    return '<!doctype html>\n<html lang="' + langCode(lang) + '"><head>' +
      '<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<meta name="theme-color" content="#f7f7f4"><title>' + e(title) + '</title>' +
      meta('description', description) +
      tag('og:title', title) + tag('og:description', description) + tag('og:type', 'website') +
      meta('twitter:card', 'summary_large_image') + meta('twitter:title', title) + meta('twitter:description', description) +
      (origin && canonical ? '<link rel="canonical" href="' + e(origin + href(path)) + '">' +
        tag('og:url', origin + href(path)) + tag('og:image', ogImage) + meta('twitter:image', ogImage) : '') +
      alternates + jsonLdTag + '<link rel="stylesheet" href="' + e(url('site.css')) + '">' +
      '<link rel="icon" href="' + e(asset('favicon.png')) + '" type="image/png">' +
      '<script defer src="' + e(url('site.js')) + '"></script></head><body>' +
      '<a class="skip" href="#main">' + e(copy.skip) + '</a>' +
      '<header class="site-header"><div class="wrap header-row">' +
      '<a class="brand" href="' + e(href()) + '">' + mark + '<span>' + e(copy.name) + '</span></a>' +
      '<nav class="main-nav" aria-label="' + e(copy.nav) + '">' +
      nav.map(([navPath, name]) => '<a' + (section === navPath ? ' aria-current="page"' : '') + ' href="' + e(href(navPath)) + '">' + e(name) + '</a>').join('') +
      '</nav><a class="language" lang="' + langCode(other) + '" href="' + e(url((other === 'en' ? 'en/' : '') + path)) + '">' + e(copy.switch) + '</a>' +
      '</div></header><main id="main">' + body + '</main>' +
      '<footer class="site-footer"><div class="wrap footer-row"><div><a class="brand" href="' + e(href()) + '">' +
      mark + '<span>' + e(copy.name) + '</span></a><div class="footer-detail">' + e(copy.role) + ' · © ' + new Date().getFullYear() + ' ' + e(copy.fullName) + '</div></div>' +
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
    const visualClass = project.coverFit === 'contain' ? 'card-visual is-contain' : 'card-visual';
    return '<li class="project-card" data-category="' + e(project.category) + '"><a href="' +
      e(href('projects/' + project.slug + '/')) + '"><div class="' + visualClass + '">' + thumb(project) + '</div><div class="card-body">' +
      '<div class="card-meta"><span>' + e(category(project.category)) + '</span>' +
      (project.year ? '<span>' + e(project.year) + '</span>' : '') + '</div>' +
      '<h3 lang="' + langCode(project.lang) + '">' + e(project.title) + '</h3>' +
      '<p lang="' + langCode(project.lang) + '">' + e(project.summary) + '</p></div></a></li>';
  }

  function highlightsStrip() {
    const items = copy.highlights || [];
    if (!items.length) return '';
    return '<section class="highlights-strip" aria-label="' + e(copy.highlightsLabel || copy.selected) + '">' +
      '<ul class="highlights-grid">' +
      items.map((item) => '<li class="highlight-item"><strong>' + e(item.value) + '</strong><span>' + e(item.detail) + '</span></li>').join('') +
      '</ul></section>';
  }

  function openSourceSection() {
    if (!openSource.length) return '';
    return '<section class="oss-section" aria-labelledby="open-source"><div class="section-heading">' +
      '<div><h2 id="open-source">' + e(copy.openSourceTitle) + '</h2>' +
      '<p class="section-subtitle">' + e(copy.openSourceDescription) + '</p></div>' +
      '<a class="text-link" href="' + e(link(githubHref)) + '">' + e(copy.viewGitHub) + '</a></div>' +
      '<ul class="oss-grid">' +
      openSource.map((item) => '<li class="oss-card"><a href="' + e(link(item.href)) + '">' +
        '<div class="oss-top"><span class="oss-name">' + e(item.name) + '</span>' +
        '<span class="oss-badge">' + e(localizedText(item.badge)) + '</span></div>' +
        '<p class="oss-desc">' + e(localizedText(item.description)) + '</p></a></li>').join('') +
      '</ul></section>';
  }

  function home(featured) {
    return frame({ title: copy.name + ' · ' + copy.role, description: copy.hero.description, body:
      '<div class="wrap home-top"><section class="hero"><div class="hero-copy">' +
      '<p class="hero-kicker">' + compass + '<span>' + e(copy.hero.kicker) + '</span></p>' +
      '<h1>' + e(copy.name) + '</h1><p class="hero-role">' + e(copy.role) + '</p>' +
      '<p class="hero-description">' + e(copy.hero.description) + '</p>' +
      '<div class="hero-actions"><a class="button primary" href="' + e(href('projects/')) + '">' + e(copy.viewProjects) +
      '</a><a class="button secondary" href="' + e(href('about/')) + '">' + e(copy.about) + '</a></div></div>' +
      '<figure class="hero-figure"><img src="' + e(heroImage) + '" alt="' + e(copy.hero.alt) + '" fetchpriority="high">' +
      (copy.hero.caption ? '<figcaption>' + e(copy.hero.caption) + '</figcaption>' : '') + '</figure></section>' +
      highlightsStrip() +
      (featured.length ? '<section class="featured" aria-labelledby="featured"><div class="section-heading">' +
        '<h2 id="featured">' + e(copy.selected) + '</h2><a class="text-link" href="' +
        e(href('projects/')) + '">' + e(copy.allProjects) + '</a></div><ul class="project-grid featured-grid">' + featured.map(card).join('') +
        '</ul></section>' : '') +
      openSourceSection() +
      '<section class="home-more"><div><h2>' + e(copy.media) + '</h2><p>' + e(copy.mediaDescription) + '</p></div>' +
      '<a class="button secondary" href="' + e(href('media/')) + '">' + e(copy.browseMedia) + '</a></section></div>',
    });
  }

  function archive(items) {
    const counts = Object.fromEntries(Object.keys(categories).map((key) => [key, items.filter((p) => p.category === key).length]));
    const filter = (id, title, count) =>
      '<button type="button" data-filter="' + e(id) + '" aria-pressed="' + (id === 'all') + '">' + e(title) +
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
      '<div class="wrap detail-page"><a class="text-link backlink" href="' + e(href('projects/')) + '">' +
      e(copy.allProjects) + '</a><header class="page-heading project-heading" lang="' + langCode(item.lang) + '">' +
      '<div class="project-category">' + e(category(item.category)) + (item.year ? ' <span>·</span> ' + e(item.year) : '') + '</div>' +
      '<h1>' + e(item.title) + '</h1><p>' + e(item.summary) + '</p></header>' +
      (item.cover ? '<figure class="detail-cover' + (item.coverFit === 'contain' ? ' is-contain' : '') + '"><img src="' + e(item.cover) + '" alt="' + e(item.coverAlt) +
        '" fetchpriority="high"></figure>' : '') + '<article class="prose" lang="' + langCode(item.lang) + '">' + item.html +
      '</article></div>',
    });
  }

  function article(section, data, html) {
    return frame({ title: data.title + ' · ' + copy.name, path: section + '/', section: section + '/',
      description: data.summary, image: section === 'about' ? asset(copy.portrait) : undefined, body: '<div class="wrap detail-page">' +
      (section === 'about' ? '<header class="page-heading about-heading"><div><h1>' + e(data.title) + '</h1><p>' +
        e(data.summary) + '</p></div><img src="' + e(asset(copy.portrait)) + '" alt="' + e(copy.name) + '"></header>'
      : '<header class="page-heading"><h1>' + e(data.title) + '</h1><p>' + e(data.summary) + '</p></header>') +
      '<article class="prose">' + html + '</article></div>',
    });
  }

  function notFound() {
    return frame({
      title: '404 · 页面未找到 / Page Not Found · ' + copy.name,
      description: '请求的页面不存在 / The requested page could not be found.',
      canonical: false,
      body: '<div class="wrap detail-page"><header class="page-heading">' +
        '<div class="project-category">404</div>' +
        '<h1>页面未找到 · Page Not Found</h1>' +
        '<p>你访问的页面可能已移动或不存在。The page you are looking for may have moved or does not exist.</p>' +
        '</header><div class="hero-actions">' +
        '<a class="button primary" href="' + e(url('')) + '">返回中文首页</a>' +
        '<a class="button secondary" href="' + e(url('en/')) + '" lang="en">Back to English Home</a>' +
        '</div></div>',
    });
  }

  return { home, archive, project, article, notFound };
}
