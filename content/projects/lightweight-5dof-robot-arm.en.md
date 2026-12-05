---
title: "Lightweight 5-DoF Robot Arm"
summary: "Mechanical design, C++ CAN/RS-485 heterogeneous actuator control, and water-pouring hardware validation for a >2 kg payload arm under 5 kg mass."
category: "robotics"
year: 2022
cover: "projects/lightweight-5dof-robot-arm/image-1.webp"
coverFit: "contain"
coverAlt: "CAD assembly model of the five-axis lightweight robot arm and end-effector gripper"
---

## Goal & Constraints

Targeted a compact desktop/mobile manipulator capable of handling **>2 kg payload** while staying under **5 kg total mass**, with unified host control spanning two heterogeneous actuator bus protocols.

## Mechanical & Control Implementation

- **Full-cycle hardware build**: Benchmarked lightweight arm architectures, set structural and torque targets, and designed, machined, and assembled the complete 5-DoF arm and gripper.
- **Heterogeneous CAN / RS-485 host control**: Developed a C++ controller coordinating two actuator types simultaneously over **CAN** and **RS-485** buses for synchronized multi-axis trajectories.
- **Hardware validation**: Demonstrated end-to-end grasping and controlled water-pouring tasks on the physical prototype.

## Demonstrations and images

```media
type: embed
src: "https://www.bilibili.com/video/BV1he4y1F7Yk/"
title: "Lightweight 5-DoF Robot Arm demonstration"
poster: "projects/lightweight-5dof-robot-arm/image-1.webp"
```
