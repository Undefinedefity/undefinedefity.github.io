---
title: "MDP3: Multimodal 3D Diffusion Policy"
summary: "First-author IEEE Access (2026) paper adaptively fusing RGB semantics, 3D point-cloud geometry, and proprioception for 68.7% average success across 14 manipulation tasks."
category: "research"
year: 2026
featured: 2
cover: "projects/mdp3/overview.webp"
coverFit: "contain"
coverAlt: "Architecture diagram of MDP3 multimodal perception fusion and diffusion policy action prediction"
---

## Problem & Motivation

RGB-only visuomotor policies are sensitive to viewpoint and appearance shifts, while point-cloud-only policies (such as DP3) can miss fine semantic cues like color or texture boundaries. Balancing 2D semantics and 3D geometry adaptively—without heavy inference overhead—remains a key challenge in robotic manipulation.

## Approach

- **Gated Multimodal Unit (GMU)**: Dynamically weights RGB semantic embeddings and 3D point-cloud geometric features conditioned on each observation.
- **Shallow Point Cloud Encoder (SPN2)**: Uses a lightweight Simplified PointNet++ architecture to extract structured 3D geometry efficiently.
- **Conditional Diffusion Policy**: Concatenates fused multimodal features with the robot’s proprioceptive state to denoise smooth action sequences.

## Results

Evaluated across **14 simulated manipulation tasks** in **Meta-World** and **Adroit** (three random seeds per method), MDP3 achieved a **68.7%** average success rate—outperforming **DP3** by **+10.9 percentage points** and **Diffusion Policy** by **+23.0 percentage points**.

## Publication

Daifeng Li, Junwei Liu, and Wei Zhang. “MDP3: A Multimodal 3-D Diffusion Policy for Visuomotor Control.” *IEEE Access*, 14, 85855–85864, 2026. [IEEE paper (DOI)](https://doi.org/10.1109/ACCESS.2026.3693095)
