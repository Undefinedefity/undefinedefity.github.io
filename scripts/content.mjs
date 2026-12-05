import { readFile } from 'node:fs/promises';
import { Marked } from 'marked';
import { parse } from 'yaml';

export const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const categories = {
  robotics: { zh: '机器人', en: 'Robotics' },
  research: { zh: '研究', en: 'Research' },
  design: { zh: '产品设计', en: 'Product design' },
  software: { zh: '软件', en: 'Software' },
};

export async function readMarkdown(path) {
  const source = (await readFile(path, 'utf8')).replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
  const parts = source.match(/^---\n([\s\S]+?)\n---(?:\n|$)([\s\S]*)$/);
  if (!parts) throw new Error(path + ' is missing its YAML front matter');
  const data = parse(parts[1]);
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error(path + ' needs a YAML mapping');
  }
  return { data, markdown: parts[2] };
}

function provider(raw) {
  const url = new URL(raw);
  if (!['https:', 'http:'].includes(url.protocol)) {
    throw new Error('Embed URL must use http(s): ' + raw);
  }
  const host = url.hostname;
  const bvid = url.pathname.match(/^\/video\/(BV[a-zA-Z0-9]+)(?:\/|$)/)?.[1];
  if (['www.bilibili.com', 'bilibili.com', 'm.bilibili.com'].includes(host) && bvid) {
    const player = new URL('https://player.bilibili.com/player.html');
    player.searchParams.set('bvid', bvid);
    player.searchParams.set('autoplay', '0');
    const part = url.searchParams.get('p');
    if (part && /^[1-9][0-9]*$/.test(part)) player.searchParams.set('p', part);
    return { src: player.href, direct: true };
  }
  const yt = host === 'youtu.be' ? url.pathname.split('/')[1]
    : ['www.youtube.com', 'youtube.com', 'm.youtube.com'].includes(host)
      ? url.searchParams.get('v') || url.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1] : '';
  if (yt && /^[\w-]{11}$/.test(yt)) {
    return { src: 'https://www.youtube-nocookie.com/embed/' + yt, direct: false };
  }
  const youku = url.pathname.match(/^\/v_show\/id_(X[\w=]+)\.html$/)?.[1];
  if (host === 'v.youku.com' && youku) {
    return { src: 'https://player.youku.com/embed/' + youku, direct: false };
  }
  throw new Error('Use a Bilibili, YouTube or Youku video URL: ' + raw);
}

export function renderMarkdown(markdown, { asset, link, lang }) {
  const strings = lang === 'zh'
    ? { watch: '加载视频', original: '在原平台观看', download: '打开视频文件' }
    : { watch: 'Load video', original: 'Watch on the original platform', download: 'Open video file' };

  const marked = new Marked();
  marked.use({ renderer: {
    html({ text }) { return escape(text); },
    link({ href, title, tokens }) {
      const label = this.parser.parseInline(tokens);
      const url = link(href);
      return '<a href="' + escape(url) + '"' + (title ? ' title="' + escape(title) + '"' : '') + '>' + label + '</a>';
    },
    image({ href, title, text }) {
      const url = asset(href);
      return '<img src="' + escape(url) + '" alt="' + escape(text) + '"' +
        (title ? ' title="' + escape(title) + '"' : '') + ' loading="lazy" decoding="async">';
    },
    code({ text, lang: info }) {
      if (info?.trim() !== 'media') return false;
      const item = parse(text);
      if (!item || typeof item.src !== 'string' || !item.src.trim()
        || typeof item.title !== 'string' || !item.title.trim()) {
        throw new Error('A media block needs src and title');
      }
      const title = escape(item.title);
      const caption = item.caption || item.title;
      const still = item.poster ? escape(asset(item.poster)) : '';
      let content;
      switch (item.type) {
        case 'image':
          content = '<img src="' + escape(asset(item.src)) + '" alt="' + title + '" loading="lazy" decoding="async">';
          break;
        case 'video': {
          const src = escape(asset(item.src));
          content = '<video controls playsinline preload="metadata" aria-label="' + title + '"' +
            (still ? ' poster="' + still + '"' : '') + ' src="' + src + '">' +
            '<a href="' + src + '">' + strings.download + '</a></video>';
          break;
        }
        case 'embed': {
          const player = provider(item.src);
          const embed = escape(player.src);
          const original = escape(link(item.src));
          const playerHtml = player.direct
            ? '<iframe src="' + embed + '" title="' + title + '" loading="lazy" ' +
              'referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen"></iframe>'
            : (still ? '<img src="' + still + '" alt="" loading="lazy" decoding="async">' : '') +
              '<button class="button primary" type="button" data-embed="' + embed + '" data-title="' + title + '">' +
              strings.watch + '</button>';
          content = '<div class="video-embed">' + playerHtml + '</div><a class="media-source" href="' +
            original + '">' + strings.original + '</a>';
          break;
        }
        default:
          throw new Error('Unknown media type: ' + item.type);
      }
      return '<figure class="media-frame">' + content + '<figcaption>' + escape(caption) + '</figcaption></figure>\n';
    },
  } });
  return marked.parse(markdown, { gfm: true });
}
