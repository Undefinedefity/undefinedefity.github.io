---
title: "Galaxea Open Robotics & Teleoperation Stack"
summary: "Solely owned A1Z-T teleoperation software & system architecture, refined LEMO bimanual control, G1Z/G1L grippers, and A1L convex joint sizing, maintaining 6 public GitHub repositories."
category: "robotics"
year: 2026
featured: 1
cover: "projects/galaxea-open-robotics/architecture.svg"
coverFit: "contain"
coverAlt: "System architecture diagram of Galaxea Open Robotics showing OpenA1Z-T, a1z-t, galaxea_a1z, galaxea_lemo, robot_descriptions, and CAD_files"
---

## Context & Role

Since joining **Galaxea** in March 2026 (full-time since June 2026) as a Robotics R&D Engineer, I have worked across **leader–follower teleoperation, precision motion control, end-effector grippers, joint dynamics sizing, and open-source developer tooling**, serving as primary maintainer of **6 public GitHub repositories**.

## Key Engineering Highlights

### 1. A1Z-T Leader–Follower Teleoperation & Data Collection
- **Software architecture & full-cycle ownership**: Solely owned the A1Z-T teleoperation software architecture, high-rate dual-arm independent control, gripper force feedback, and ROS 2 + MCAP data-collection workflow, closing the loop from prototyping through hardware verification.
- **Measured results**: Independent dual-arm control raised per-arm control frequency from **160–170 Hz to 200–205 Hz**; achieved responsive teleoperation capable of threading a **2.5 mm** zip tie in **~20 s**; boosted pre-training data collection efficiency by **+31%** in team evaluations; reduced PVT1.5 full-kit weight by **13.3%** (750 g → 650 g).
- **Open-source & SDK releases**: Released the fully open-source hardware and software teleoperation platform ([OpenA1Z-T](https://github.com/userguide-galaxea/OpenA1Z-T)), the A1Z-T teleoperation device SDK ([a1z-t](https://github.com/userguide-galaxea/a1z-t)), and the A1Z robotic arm SDK ([galaxea_a1z](https://github.com/userguide-galaxea/galaxea_a1z)).

### 2. LEMO Bimanual Motion Control & G0.5 / LeRobot Integration
- **Precision tracking optimization**: Addressed micro-stutter and sudden jumps during fine teleoperation by adding position-error integral compensation to the MIT feedforward torque term and establishing joint-response and end-effector benchmarks.
- **Measured results**: Cut moving-segment joint tracking RMSE from **2.340° to 0.559°**, reduced J6 error to the **0.1°** level, and lowered median command-to-feedback latency from **55 ms to 15 ms** (**−72.7%**).
- **Gripper braking & platform bring-up**: Refined G1L end-stop braking and contact-holding control to suppress rebound, cutting open/close time (including startup latency) from **~200 ms to 90 ms** (**−55%**); integrated A1Z-T into the LEMO dual-arm platform ([galaxea_lemo](https://github.com/userguide-galaxea/galaxea_lemo)) and supported data-interface and real-robot inference bring-up for Galaxea’s G0.5 VLA model and LeRobot.

### 3. G1Z Parallel Two-Finger Gripper
- Iterated finger geometry, compliant pads, and anti-slip composite structures across thin, cylindrical, irregular, and low-friction grasping tasks to fulfill 14 engineering requirements.
- Validated **>50% higher grasp success rate** over the previous-generation G1 gripper across **14 requirements and 22 test scenarios**, and designed a ribbed 3D-printed finger version to improve structural stiffness and testing turnaround.

### 4. A1L Dynamics Modeling & Convex-Optimization Joint Sizing
- Combined URDF and inverse dynamics to establish full-workspace static and dynamic torque models, and applied a **convex optimization framework** balancing joint self-mass against upstream added-torque costs to systematically size all joint actuator modules, paired with an offline trajectory and torque analysis tool.
- Filed an invention patent on the sizing methodology (first inventor, pending).

### 5. URDF Modeling, Camera Calibration & 6 Public Repositories
- Authored Galaxea’s robotic arm URDF export guidelines, standardized TCP and three-camera extrinsics with live ROS 2 / RViz fisheye previews, and refined fisheye image capture and ChArUco calibration workflows.
- Primary maintainer of 6 public repositories:
  - **A1Z robotic arm SDK** ([galaxea_a1z](https://github.com/userguide-galaxea/galaxea_a1z)): Python / C++ motion-control interface for A1Z
  - **A1Z-T teleoperation device SDK** ([a1z-t](https://github.com/userguide-galaxea/a1z-t)): single- and dual-arm leader–follower teleoperation software
  - **Fully open-source hardware & software teleoperation platform** ([OpenA1Z-T](https://github.com/userguide-galaxea/OpenA1Z-T)): 3D-printable servo leader arm & SocketCAN stack
  - **LEMO bimanual platform stack** ([galaxea_lemo](https://github.com/userguide-galaxea/galaxea_lemo)): ROS 2 Humble data collection, training & inference framework
  - **Robot description files** ([robot_descriptions](https://github.com/userguide-galaxea/robot_descriptions)): multi-robot URDFs, meshes & 3-camera ROS 2 fisheye previews
  - **Public structural CAD models** ([CAD_files](https://github.com/userguide-galaxea/CAD_files)): public robot assemblies & 3D-printable G1Z gripper fingers
