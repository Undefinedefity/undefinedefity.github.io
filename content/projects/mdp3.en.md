---
title: "MDP3: Multimodal 3D Diffusion Policy"
summary: "First-author IEEE Access paper on combining RGB, point clouds, and proprioception for robotic manipulation."
category: "research"
year: 2026
featured: 1
cover: "projects/mdp3/overview.webp"
coverAlt: "Overview of the MDP3 architecture"
---

## Approach

A gated multimodal unit (GMU) adjusts how much the policy relies on RGB semantics and point-cloud geometry. A shallow Simplified PointNet++ (SPN2) encodes the point cloud. The diffusion policy predicts actions from the fused features and the robot’s proprioceptive state.

## Results

Across 14 simulated manipulation tasks in Meta-World and Adroit, MDP3 reached a **68.7%** average success rate, **10.9** percentage points above DP3 and **23.0** points above Diffusion Policy. Each method was evaluated with three random seeds.

## Publication

Daifeng Li, Junwei Liu, and Wei Zhang. “MDP3: A Multimodal 3-D Diffusion Policy for Visuomotor Control.” *IEEE Access*, 14, 85855–85864, 2026. [IEEE paper](https://doi.org/10.1109/ACCESS.2026.3693095)
