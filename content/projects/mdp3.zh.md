---
title: "MDP3 · 多模态三维扩散策略"
summary: "融合 RGB、点云与本体感知的视觉运动控制策略，发表于 IEEE Access。"
category: "research"
year: 2026
featured: 2
cover: "projects/mdp3/overview.webp"
coverAlt: "MDP3 方法概览"
---

## 方法

用门控多模态单元动态平衡 RGB 语义与点云几何信息，并采用浅层 Simplified PointNet++ 编码点云。输入还包括机器人的本体感知信息。

## 结果

在 Meta-World 与 Adroit 的 14 个仿真操作任务中，平均成功率为 68.7%，比 DP3 高 10.9 个百分点。

[论文](https://doi.org/10.1109/ACCESS.2026.3693095) · [项目页](https://undefinedefity.github.io/MDP3/) · [代码](https://github.com/Undefinedefity/MDP3)
