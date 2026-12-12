---
title: "WheeledQuad · 轮腿混合四足机器人"
summary: "在 CLEAR Lab 负责整机装配与结构防护改进、C++ EtherCAT 底层驱动通信，以及基于有限状态机的起身站立与车式遥控验证。"
category: "robotics"
year: "2022–2023"
featured: 4
cover: "projects/wheeledquad/image-1.webp"
coverFit: "contain"
coverAlt: "WheeledQuad 轮腿混合四足机器人整机结构 CAD 渲染图"
---

## 问题与职责

轮腿混合四足平台同时具备多自由度腿部关节与轮毂驱动，对硬件装配可靠性、实时总线通信稳定性与安全状态切换提出高要求。在 CLEAR Lab 团队中承担机械防护改进、底层总线打通与基础运动状态机实现。

## 机械与底层控制实现

- **结构防护与装配**：参与整机机电装配，为关键关节补充物理机械限位，并加厚外部防护壳体以降低跌落冲击对驱动板的损伤风险。
- **C++ EtherCAT 实时通信**：使用 C++ 实现上位控制器与关节驱动板之间的 EtherCAT 底层接口，完成多轴指令下发与实时状态回传。
- **有限状态机与实机验证**：构建有限状态机（FSM）管理上电、回零、起身站立与车式遥控模式切换，先后在动力学仿真与实机平台上跑通完整站立与遥控行驶流程。

## 演示与图片

```media
type: embed
src: "https://v.youku.com/v_show/id_XNjQyMjIxMTM2NA==.html?spm=a2hkn.playlist.myhome.d_4&playMode=pugv&pv_spm=a2hkn.playlist.myhome.d_4"
title: "WheeledQuad · 轮腿混合四足机器人 · 演示"
poster: "projects/wheeledquad/image-1.webp"
```

```media
type: image
src: projects/wheeledquad/assembled.webp
title: 轮腿混合四足机器人站立姿态 CAD 模型
```
