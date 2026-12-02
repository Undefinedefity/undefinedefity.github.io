---
title: "MDP3 · 多模态三维扩散策略"
summary: "IEEE Access 第一作者论文。融合 RGB、点云与本体感知，用于机器人操作。"
category: "research"
year: 2026
featured: 1
cover: "projects/mdp3/overview.webp"
coverAlt: "MDP3 方法概览"
---

## 方法

RGB 提供物体和场景的语义信息，点云描述三维几何。门控多模态单元（GMU）根据输入动态调整两类特征的权重，浅层 Simplified PointNet++（SPN2）负责提取点云特征。扩散策略结合融合后的特征与机器人本体感知信息来预测动作。

## 结果

在 Meta-World 与 Adroit 的 14 个仿真操作任务上，平均成功率为 **68.7%**，较 DP3 和 Diffusion Policy 分别高 **10.9** 和 **23.0** 个百分点。每种方法使用三个随机种子进行评估。

## 论文

Daifeng Li, Junwei Liu, and Wei Zhang. “MDP3: A Multimodal 3-D Diffusion Policy for Visuomotor Control.” *IEEE Access*, 14, 85855–85864, 2026. [IEEE 论文](https://doi.org/10.1109/ACCESS.2026.3693095)
