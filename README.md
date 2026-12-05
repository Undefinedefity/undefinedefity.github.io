# Daifeng Li · 李岱峰 — Robotics Portfolio & Résumé

Bilingual (Chinese / English) personal website showcasing robotics engineering projects, research publications, online résumé, and videos — built as a zero-framework static site deployed on GitHub Pages.

- **Live site (中文)**: <https://undefinedefity.github.io/>
- **Live site (English)**: <https://undefinedefity.github.io/en/>
- **GitHub**: <https://github.com/Undefinedefity>

## Highlights / 站点特点

- **Static-first & zero runtime bloat**: Markdown + YAML front matter compiled at build time via Node.js 22 (`marked` + `yaml`), producing clean semantic HTML, `sitemap.xml`, `robots.txt`, bilingual `404.html`, `hreflang`, and Open Graph / Twitter metadata.
- **Full ZH/EN parity**: Synchronized Chinese (`/`) and English (`/en/`) pages with language-preserving project filters and deterministic cross-language project ordering.
- **Build-time validation**: Validates internal links, local asset paths, URL protocols, front matter schema, and cross-language metadata consistency during `npm run build`.

---

## Content Structure / 内容维护

| Content / 修改内容 | File / 文件路径 |
| --- | --- |
| Home hero, navigation, contact links / 首页简介、导航、联系方式 | `content/profile.json` |
| Bilingual résumé / 中英文简历 | `content/about.zh.md`, `content/about.en.md` |
| Writing, teaching & videos / 文章、教学与视频 | `content/media.zh.md`, `content/media.en.md` |
| Project pages / 项目详情 | `content/projects/<slug>.zh.md`, `content/projects/<slug>.en.md` |
| Images, GIFs, MP4 videos / 图片与视频素材 | `src/assets/` (`projects/<slug>/`) |

## Local Development / 本地开发与预览

Requires **Node.js >= 22**.

```sh
npm ci
npm run new:project -- my-robot zh
npm run new:project -- my-robot en
npm run dev
```

Open <http://127.0.0.1:4173/>. New projects start with `draft: true`; remove it to publish.

### Project Front Matter / 项目字段说明

- `category`: `robotics` | `research` | `design` | `software`
- `year` *(optional)*: `2026`, `2022–2023`, `2026–present`, or `2026–至今`
- `featured` *(optional)*: positive integer (`1`, `2`, `3`, `4`...) controlling home page featured order (must match across ZH/EN)
- `cover` & `coverAlt`: path relative to `src/assets/` (e.g. `projects/my-robot/cover.webp`) with a descriptive alt text
- `coverFit` *(optional)*: `cover` *(default)* or `contain` (recommended for architecture diagrams and white-background CAD renders)

### Media Blocks / 媒体块语法

Supported `type` values inside ```` ```media ```` fenced blocks: `image`, `video` (local H.264/AAC MP4), and `embed` (Bilibili BV loads inline lazily; YouTube & Youku use click-to-load placeholders with an original-platform link).

````markdown
```media
type: embed
src: https://www.bilibili.com/video/BV1he4y1F7Yk/
title: 样机演示
```
````

## Build & Deploy / 构建与部署

```sh
SITE_ORIGIN=https://undefinedefity.github.io npm run build
```

Pushing to `main` automatically builds and deploys `dist/` to GitHub Pages via `.github/workflows/pages.yml`.
