---
title: "轻量级五自由度机械臂"
summary: "实现负载 >2 kg、自重 <5 kg 的五自由度轻量级机械臂设计、CAN/RS-485 异构驱动控制与实机倒水演示。"
category: "robotics"
year: 2022
cover: "projects/lightweight-5dof-robot-arm/image-1.webp"
coverFit: "contain"
coverAlt: "五自由度轻量级机械臂与末端夹爪的 CAD 装配模型"
---

## 问题与指标

面向桌面与移动操作场景，在严格控制整机自重小于 **5 kg** 的约束下实现大于 **2 kg** 的有效负载，同时需要在一套上位机软件中统一协调两类不同协议的关节驱动器。

## 机械与控制实现

- **结构设计与加工**：对主流轻量级机械臂构型开展调研，确立尺寸与扭矩指标，完成五自由度机械臂及末端夹爪的完整结构设计、机加工与整机装配。
- **异构总线 C++ 上位机**：使用 C++ 开发统一控制程序，通过 **CAN** 与 **RS-485** 双总线分别驱动两类不同型号执行器，实现多轴协同轨迹规划与控制。
- **实机验证**：在物理样机上稳定完成抓取与倒水等连续操作任务。

## 演示与图片

```media
type: embed
src: "https://www.bilibili.com/video/BV1he4y1F7Yk/"
title: "轻量级五自由度机械臂 · 演示"
poster: "projects/lightweight-5dof-robot-arm/image-1.webp"
```
