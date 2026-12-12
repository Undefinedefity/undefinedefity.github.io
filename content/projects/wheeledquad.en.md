---
title: "WheeledQuad: A Wheel-legged Quadruped"
summary: "Mechanical assembly and drive protection, C++ EtherCAT low-level bus interface, and finite-state-machine standing and remote driving at CLEAR Lab."
category: "robotics"
year: "2022–2023"
featured: 4
cover: "projects/wheeledquad/image-1.webp"
coverFit: "contain"
coverAlt: "CAD rendering of the WheeledQuad wheel-legged quadruped robot"
---

## Problem & Scope

Combining multi-DoF articulated legs with motorized wheels requires robust mechanical protection, deterministic fieldbus communication, and safe mode transitions. At CLEAR Lab, I worked on hardware hardening, low-level communication bring-up, and base state-machine control.

## Mechanics & Low-Level Control

- **Hardware hardening & assembly**: Assisted with full-robot electromechanical assembly, added physical joint hard stops, and thickened protective housings to shield actuator drives during test drops.
- **C++ EtherCAT interface**: Implemented the C++ EtherCAT communication layer between the high-level controller and motor driver boards for synchronous multi-axis commands and feedback.
- **Finite-state-machine validation**: Built an FSM organizing initialization, standing up, and wheeled remote-driving modes, verified first in simulation and then on physical hardware.

## Demonstrations and images

```media
type: embed
src: "https://v.youku.com/v_show/id_XNjQyMjIxMTM2NA==.html?spm=a2hkn.playlist.myhome.d_4&playMode=pugv&pv_spm=a2hkn.playlist.myhome.d_4"
title: "WheeledQuad: A Wheel-legged Quadruped demonstration"
poster: "projects/wheeledquad/image-1.webp"
```

```media
type: image
src: projects/wheeledquad/assembled.webp
title: Standing-posture CAD model of the wheeled quadruped
```
