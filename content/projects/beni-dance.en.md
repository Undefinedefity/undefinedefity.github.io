---
title: "Beni Dance · A Robot Rhythm Game"
summary: "Tap along on a phone or keyboard to make Beni dance. Play with a real robot or a 3D model in the browser."
category: robotics
year: 2026
featured: 5
cover: projects/beni-dance/hero-real-beni.jpg
coverAlt: "A laptop showing the 3D stage beside the physical Beni robot"
---

[Source code and setup](https://github.com/Undefinedefity/beni-dance)

I wanted players to see how well they timed a beat just by watching Beni. Enter the directions, then hit BEAT in time with the music. Four Perfect hits in a row earn a dance solo. Miss a beat and Beni hangs its head.

```media
type: embed
src: https://www.bilibili.com/video/BV1WeCezFECV/
title: Beni Dance on a physical robot
```

## From a tap to a dance step

I built the timing and choreography engine in TypeScript. Whether you use arrow keys and the space bar or tap a phone screen, the same engine scores your timing and adjusts the choreography based on each hit or miss and your current streak.

**In the browser**, a sideways lean poses a small geometry problem. One leg has to extend while the other bends to keep both wheels on the floor. I used two-link inverse kinematics in Three.js to solve for the joint angles, allowing the wheels to lift during jumps.

**On the robot**, a Python service sends motion commands at 50 Hz through the Beni SDK and coordinates 14 RGBW lights and the onboard speaker with the choreography. Flips require explicit opt-in and switch off automatically when the battery runs low.

```media
type: image
src: projects/beni-dance/ui-showcase.png
title: Beni Dance game interface
```
