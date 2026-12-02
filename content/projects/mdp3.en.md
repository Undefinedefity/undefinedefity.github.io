---
title: "MDP3: Multimodal 3D Diffusion Policy"
summary: "An IEEE Access paper on combining RGB, point clouds, and proprioception for visuomotor control."
category: "research"
year: 2026
featured: 2
cover: "projects/mdp3/overview.webp"
coverAlt: "Overview of the MDP3 architecture"
---

## Approach

A gated multimodal unit adjusts the contribution of RGB semantics and point-cloud geometry. A simplified PointNet++ encodes the point cloud, and the policy also receives proprioceptive state.

## Results

On 14 simulated manipulation tasks across Meta-World and Adroit, MDP3 reached a 68.7% average success rate, 10.9 percentage points above DP3.

[Paper](https://doi.org/10.1109/ACCESS.2026.3693095) · [Project page](https://undefinedefity.github.io/MDP3/) · [Code](https://github.com/Undefinedefity/MDP3)
