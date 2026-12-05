---
title: "MDP3 · 多模态三维扩散策略"
summary: "IEEE Access 2026 第一作者论文。通过门控多模态单元自适应融合 RGB 语义、三维点云几何与本体感知，14 个仿真操作任务平均成功率达 68.7%。"
category: "research"
year: 2026
featured: 2
cover: "projects/mdp3/overview.webp"
coverFit: "contain"
coverAlt: "MDP3 多模态感知融合与扩散策略动作预测整体架构图"
---

## 问题与动机

纯 RGB 模仿学习策略容易受光照与视角变化干扰，而纯点云策略（如 DP3）在缺乏细粒度色彩与纹理语义的操作任务中容易丢失关键状态信息。如何在不引入过高计算负担的前提下动态平衡二维语义与三维几何，是视觉运动控制的核心难点。

## 方法

- **门控多模态单元（GMU）**：根据当前观测动态学习并调整 RGB 语义特征与三维点云几何特征的融合权重，避免单一模态主导导致的退化。
- **浅层点云编码（SPN2）**：设计轻量级的 Simplified PointNet++ 编码器高效提取局部与全局三维几何特征。
- **条件扩散动作生成**：将融合视觉特征与机器人本体感知状态拼接作为条件输入，由扩散策略预测平滑的动作序列。

## 实验结果

在 **Meta-World** 与 **Adroit** 共 **14 个**仿真操作任务上（每方法均取 3 个随机种子评估），MDP3 取得 **68.7%** 的平均成功率，较 **DP3** 提升 **10.9 个百分点**，较 **Diffusion Policy** 提升 **23.0 个百分点**。

## 论文

Daifeng Li, Junwei Liu, and Wei Zhang. “MDP3: A Multimodal 3-D Diffusion Policy for Visuomotor Control.” *IEEE Access*, 14, 85855–85864, 2026. [IEEE 论文（DOI）](https://doi.org/10.1109/ACCESS.2026.3693095)
