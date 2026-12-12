---
title: "Beni Dance · 轮足机器人节奏游戏"
summary: "用键盘或手机踩点，让 Beni 随音乐起舞。可以连接真机，也可以在浏览器里用 3D 模型玩完整首歌。"
category: robotics
year: 2026
featured: 2
cover: projects/beni-dance/hero-real-beni.jpg
coverAlt: "笔记本上的 Beni Dance 3D 舞台与旁边的 Beni 真机"
---

[GitHub 源码](https://github.com/Undefinedefity/beni-dance) · [中文使用指南](https://github.com/Undefinedefity/beni-dance/blob/main/README_ZH.md)

我想让玩家从机器人的动作里看出自己有没有踩准节拍。按对方向后，在鼓点落下时按下 BEAT。连续四次 Perfect，Beni 就会跳一段独舞。错过节拍，它会低下头。

```media
type: embed
src: https://www.bilibili.com/video/BV1WeCezFECV/
title: Beni 炫舞 · 轮足机器人真机演示
```

## 从按键到舞步

我用 TypeScript 实现节奏判定和舞步编排。电脑端用方向键和空格，手机端用横屏触控。两种输入都由同一套逻辑判断时机，再根据判定等级和连续命中次数调整预设舞步。

**在浏览器里**，Beni 侧倾时，两条腿需要伸缩不同的长度，才能让两个轮子都贴着地面。我在 Three.js 中用双连杆逆运动学求解每条腿的关节角度，跳跃时再允许轮子离地。

**连接真机后**，Python 服务通过 Beni SDK 以 50 Hz 发送运动指令，并配合舞步控制 14 颗 RGBW 灯和机身扬声器。特技动作需要单独开启，电量过低时会自动禁用空翻。

```media
type: image
src: projects/beni-dance/ui-showcase.png
title: Beni Dance 游戏界面
```
