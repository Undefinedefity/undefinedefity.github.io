import { cp, mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, escape as e, readMarkdown, renderMarkdown, slugPattern } from './content.mjs';
import { templates } from './templates.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const source = join(root, 'src');
const output = join(root, 'dist');
const staging = output + '.build';
const base = process.env.SITE_BASE || '/';
if (!/^\/(?:[a-zA-Z0-9._-]+\/)*$/.test(base) || base.split('/').some((part) => part === '.' || part === '..')) {
  throw new Error('SITE_BASE must be / or a prefix such as /personal-site/');
}
const origin = process.env.SITE_ORIGIN ? new URL(process.env.SITE_ORIGIN).origin : '';
const pages = new Map();
const assets = new Set((await readdir(join(source, 'assets'), { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile()).map((entry) => join(entry.parentPath, entry.name).slice(join(source, 'assets').length + 1)));

const url = (path = '') => base + path;
function link(raw) {
  const value = String(raw || '').trim();
  if (/^https?:\/\/[^\s]+$/i.test(value) || /^mailto:[^\s]+$/i.test(value) || value.startsWith('#')) return value;
  if (value.startsWith('/') && !value.startsWith('//')) return url(value.slice(1));
  throw new Error('Invalid URL: ' + value);
}
function asset(raw) {
  if (/^https?:\/\/[^\s]+$/i.test(raw)) return raw;
  const key = raw.replace(/^\/?assets\//, '').replace(/^\.\//, '');
  if (!assets.has(key)) throw new Error('Missing file in src/assets: ' + key);
  return url('assets/' + key.split('/').map(encodeURIComponent).join('/'));
}
function add(path, html) {
  if (pages.has(path)) throw new Error('Duplicate page: ' + path);
  pages.set(path, html);
}

const profile = JSON.parse(await readFile(join(root, 'content', 'profile.json'), 'utf8'));
const projectDir = join(root, 'content', 'projects');
const filenames = (await readdir(projectDir)).filter((name) => name.endsWith('.md')).sort();
const rawProjects = await Promise.all(filenames.map(async (name) => {
  try {
    return { name, ...(await readMarkdown(join(projectDir, name))) };
  } catch (error) {
    throw new Error(name + ': ' + error.message, { cause: error });
  }
}));
const published = new Map();
for (const { name, data, markdown } of rawProjects) {
  const match = name.match(/^([a-z0-9-]+)\.(zh|en)\.md$/);
  if (!match || !slugPattern.test(match[1])) throw new Error('Use <slug>.zh.md or <slug>.en.md: ' + name);
  if (data.draft != null && typeof data.draft !== 'boolean') throw new Error('draft must be true or false: ' + name);
  if (data.draft) continue;
  if (typeof data.title !== 'string' || !data.title.trim() || typeof data.summary !== 'string' || !data.summary.trim()
    || !Object.hasOwn(categories, data.category) || (data.year != null && !/^\d{4}(?:[–-]\d{4})?$/.test(data.year))
    || (data.featured != null && (!Number.isInteger(data.featured) || data.featured < 1))) {
    throw new Error('Check title, summary, category, year and featured rank in ' + name);
  }
  const [ , slug, lang ] = match;
  try {
    const html = renderMarkdown(markdown, { asset, link, lang });
    const cover = data.cover ? asset(data.cover) : null;
    if (cover && !data.coverAlt) throw new Error('A cover needs coverAlt');
    if (!published.has(slug)) published.set(slug, {});
    published.get(slug)[lang] = { ...data, slug, lang, cover, html };
  } catch (error) {
    throw new Error(name + ': ' + error.message, { cause: error });
  }
}

for (const lang of ['zh', 'en']) {
  const projects = [...published.values()].map((record) => record[lang] || record.zh || record.en)
    .sort((a, b) => Number(String(b.year || 0).slice(-4)) - Number(String(a.year || 0).slice(-4)) || a.title.localeCompare(b.title, lang));
  const featured = projects.filter((item) => item.featured).sort((a, b) => a.featured - b.featured);
  const copy = profile[lang];
  const template = templates({ lang, url, asset, link, origin, copy, contact: profile.contact });
  const local = (path = '') => (lang === 'en' ? 'en/' : '') + path;
  add(local(), template.home(featured));
  add(local('projects/'), template.archive(projects));
  for (const { slug } of projects) {
    const item = published.get(slug)[lang] || published.get(slug).zh || published.get(slug).en;
    add(local('projects/' + slug + '/'), template.project(item));
  }
  for (const name of ['about', 'media']) {
    const { data, markdown } = await readMarkdown(join(root, 'content', name + '.' + lang + '.md'));
    add(local(name + '/'), template.article(name, data, renderMarkdown(markdown, { asset, link, lang })));
  }
}

const normalizePath = (path) => path === '' ? 'index.html' : path + 'index.html';
for (const [path, html] of pages) {
  for (const [, ref] of html.matchAll(/(?:href|src|poster|content)="([^"]+)"/g)) {
    if (!ref.startsWith(base) || ref.startsWith('//')) continue;
    const route = decodeURIComponent(ref.slice(base.length).split(/[?#]/)[0]);
    if (route.startsWith('assets/') || route === 'site.css' || route === 'site.js') continue;
    if (!pages.has(route)) throw new Error('Broken internal link on ' + path + ': ' + ref);
  }
}

await rm(staging, { recursive: true, force: true });
await mkdir(staging, { recursive: true });
await Promise.all([
  cp(join(source, 'assets'), join(staging, 'assets'), { recursive: true, filter: (path) => !path.endsWith('.DS_Store') }),
  cp(join(source, 'site.css'), join(staging, 'site.css')),
  cp(join(source, 'site.js'), join(staging, 'site.js')),
  writeFile(join(staging, '.nojekyll'), ''),
  ...[...pages].map(async ([path, html]) => {
    const target = join(staging, normalizePath(path));
    await mkdir(join(staging, path), { recursive: true });
    await writeFile(target, html);
  }),
]);
if (origin) {
  await writeFile(join(staging, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    [...pages.keys()].map((path) => '<url><loc>' + e(origin + url(path)) + '</loc></url>').join('') + '</urlset>\n');
}
await rm(output, { recursive: true, force: true });
await rename(staging, output);
console.log('Built ' + pages.size + ' pages at ' + output);
