---
title: "哪吒 II · 轮腿混合机器人"
summary: "在 CLEAR Lab 参与轮腿混合机器人的并联结构迭代、平面轮式倒立摆 LQR 平衡控制与实机验证，获广东“挑战杯”特等奖及全国二等奖。"
category: "robotics"
year: 2023
featured: 3
cover: "projects/nezha/image-1.webp"
coverAlt: "哪吒 II 轮腿混合机器人在工业场景中的渲染图"
---

## 问题与方案

传统纯足式机器人长距离续航与平地速度受限，而纯轮式底盘难以适应复杂高度变化与狭窄空间。哪吒 II 采用全铝合金并联连杆腿部结构（整机约 14.6 kg，高度可在 353–1022 mm 间调节），支持在四轮高速行驶姿态与双轮足直立平衡姿态间切换。

## 控制实现与实机验证

- **动力学建模与 LQR 控制**：基于二维平面轮式倒立摆动力学模型设计线性二次型调节器（LQR），实现双轮足直立自平衡与速度跟踪控制。
- **机电闭环迭代**：深度参与户外与室内实机测试，依据运行反馈迭代腿部连杆刚度与结构细节，并在 2023 世界机器人大会（WRC）公开展示实机平衡与载物运行。

## 竞赛成果

主导团队“挑战杯”申报材料与答辩准备，项目获**第十七届广东“挑战杯”特等奖**、**第十八届“挑战杯”全国二等奖**及世界机器人大赛共融机器人创新创意赛三等奖。[南方科技大学报道](https://aim.sustech.edu.cn/Article-detail-id-223.html)

## 演示与图片

```media
type: image
src: "projects/nezha/image-2.webp"
title: "四轮与轮足站立双姿态及尺寸参数示意（第三代硬件版本）"
```

```media
type: video
src: "projects/nezha/motion-3.mp4"
poster: "projects/nezha/motion-3-poster.jpg"
title: "轮足机器人户外行驶与平衡运动演示"
```

```media
type: embed
src: "https://v.youku.com/v_show/id_XNjQyMjIxNjAyOA==.html?spm=a2hkn.playlist.myhome.d_2&playMode=pugv&pv_spm=a2hkn.playlist.myhome.d_2"
title: "轮足机器人演示"
poster: "projects/nezha/image-1.webp"
```

```media
type: image
src: projects/nezha/competition.webp
title: 哪吒 II 在 2023 世界机器人大会上的样机展示
```
