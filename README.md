# 李岱峰个人网站 · Daifeng Li

中英文机器人项目、在线简历、文章与视频。网站在构建时将 Markdown 生成静态页面，适用于 GitHub Pages。

## 平时更新

| 要修改的内容 | 文件 |
| --- | --- |
| 首页简介、导航名称、联系方式 | `content/profile.json` |
| 中文和英文简历 | `content/about.zh.md`、`content/about.en.md` |
| 文章与视频 | `content/media.zh.md`、`content/media.en.md` |
| 项目详情 | `content/projects/<slug>.zh.md`、`content/projects/<slug>.en.md` |
| 图片、GIF、视频 | `src/assets/`，项目素材按 `projects/<slug>/` 存放 |

小改动可以在 GitHub 网页直接编辑文件并提交。更新进入 `main` 后，GitHub Actions 会重新构建并部署。

## 新建项目并预览

本地需要 Node.js 22 或更新版本。

```sh
npm ci
npm run new:project -- my-robot zh
npm run new:project -- my-robot en
npm run dev
```

打开 <http://127.0.0.1:4173/>。新项目默认是草稿，填好内容后删除 `draft: true`，页面就会出现在预览里。若暂时只有一种语言，另一语言的项目页会使用已有版本。

- `category` 支持 `robotics`、`research`、`design` 和 `software`。
- `year` 可省略，也可以填 `2026` 或 `2025–2026`。
- `featured: 1`、`featured: 2` 等决定首页展示及顺序。双语文档应使用相同序号。
- `cover` 从 `src/assets/` 开始写路径，例如 `projects/my-robot/cover.webp`，并填写 `coverAlt`。

## 添加媒体

普通图片和 GIF 都可以用 Markdown 语法插入。路径从 `src/assets/` 开始。

```markdown
![机械臂样机](projects/my-robot/prototype.webp)
![夹爪重复开合](projects/my-robot/gripper-motion.gif)
```

用下面的媒体块添加片段标题、封面和网页播放器。短视频可放进素材目录，建议使用 H.264/AAC 的 MP4 并控制体积。

~~~~markdown
```media
type: video
src: projects/my-robot/demo.mp4
poster: projects/my-robot/prototype.webp
title: 样机抓取演示
```
~~~~

较长视频可用平台链接。哔哩哔哩播放器会在视频进入视野时加载，由访客点击播放。YouTube 和优酷播放器通过加载按钮打开。每个嵌入视频都保留原平台入口。

~~~~markdown
```media
type: embed
src: https://www.bilibili.com/video/BV1he4y1F7Yk/
title: 样机演示
```
~~~~

`embed` 支持哔哩哔哩 BV 链接、YouTube 和优酷。链接和媒体路径会在构建时校验。添加带说明文字的图片可使用 `type: image`、`src` 和 `title`。

## 构建和部署

`npm run build` 生成 `dist/`。GitHub Pages 的发布源为 **GitHub Actions**，工作流位于 `.github/workflows/pages.yml`。GitHub Pages 项目子目录可以通过构建时的 `SITE_BASE` 设置，例如 `/personal-site/`。独立域名上线后可将该域名配置在 GitHub Pages 设置中。
