---
title: Résumé
summary: Daifeng Li · Robotics R&D Engineer · Shenzhen
---

## About

I earned my B.Eng. in Robotics Engineering at Southern University of Science and Technology (SUSTech) and was admitted ranked 1st in postgraduate recommendation to Prof. Wei Zhang’s [CLEAR Lab](https://github.com/clearlab-sustech) for a master’s degree in Intelligent Manufacturing and Robotics. My research covered legged robot design and control as well as multimodal diffusion policies for visuomotor control. I am currently a Robotics R&D Engineer at Galaxea, working on robot motion control, leader–follower teleoperation, and system integration.

## Experience

### Galaxea · Robotics R&D Engineer

Mar 2026–present (full-time since June 2026), Shenzhen. See project overview: [Galaxea Open Robotics & Teleoperation Stack](/en/projects/galaxea-open-robotics/).

- **A1Z-T teleoperation & data collection**: Solely owned the teleoperation software architecture, high-rate dual-arm independent control, gripper force feedback, and ROS 2 + MCAP data-collection workflows; raised dual-arm control rates from **160–170 Hz to 200–205 Hz**, increased pre-training data collection efficiency by **+31%**, cut PVT1.5 full-kit weight by **13.3%** (750 g → 650 g), and released the fully open-source hardware and software teleoperation platform.
- **LEMO bimanual control & vision modeling**: Added position-error integral compensation to MIT feedforward torque, cutting moving-segment joint tracking RMSE from **2.340° to 0.559°** and median command-to-feedback latency from **55 ms to 15 ms** (**−72.7%**); refined G1L end-stop braking and contact-holding control to suppress rebound, reducing open/close time from **200 ms to 90 ms** (**−55%**); built three-camera URDF extrinsics and live ROS 2 fisheye previews, and supported G0.5 / LeRobot real-robot inference bring-up.
- **G1Z parallel two-finger gripper**: Iterated finger geometry, compliant structure, and anti-slip materials; validated **>50% higher grasp success** over the previous-generation G1 across **14 requirements and 22 test scenarios**, and designed a ribbed 3D-printed finger version to improve structural stiffness and testing turnaround.
- **A1L dynamics & convex joint sizing**: Established full-workspace static and dynamic models via URDF inverse dynamics and applied a **convex optimization framework** to systematically size joint actuator modules, paired with an offline trajectory and torque analysis tool.
- **Developer ecosystem & open-source maintenance**: Primary maintainer of 6 public GitHub repositories—the A1Z robotic arm SDK ([galaxea_a1z](https://github.com/userguide-galaxea/galaxea_a1z)), the A1Z-T teleoperation device SDK ([a1z-t](https://github.com/userguide-galaxea/a1z-t)), the fully open-source hardware & software teleoperation platform ([OpenA1Z-T](https://github.com/userguide-galaxea/OpenA1Z-T)), the LEMO bimanual platform ([galaxea_lemo](https://github.com/userguide-galaxea/galaxea_lemo)), robot description files ([robot_descriptions](https://github.com/userguide-galaxea/robot_descriptions)), and public structural CAD models ([CAD_files](https://github.com/userguide-galaxea/CAD_files)).

### Shenzhen Yidian Xingchen Technology · Co-founder & Statutory Supervisor

July 2023–July 2024 (part-time co-founding during the Huawei internship; leave of absence from master’s study), Shenzhen.

I helped found a youth STEM education team, leading market and user research, curriculum design, and competition coaching. Students I coached won the Shenzhen championship with a perfect score and a national gold award at the World Robot Olympiad (WRO).

### Huawei 2012 Laboratories, Central Research Institute · Algorithm Engineering Intern

July–Dec 2023, Shenzhen (Future Innovative Device Lab).

Helped iterate the multi-zoom framing annotation tool `CropTool`, defined four-category annotation guidelines (portrait, street, architecture, landscape), and ran multi-smartphone real-world evaluations. Building on the team’s existing aesthetics scoring and smart cropping models (partially trained on datasets from this annotation tool), developed Python and Gradio web evaluation tools that cut per-image processing time from ~120 s to 30 s (~75% faster) via input image preprocessing; these integrated capabilities evolved into **AI-Assisted Composition** (real-time framing recommendation and focal-length switching across portrait, landscape, and architecture scenes), which later debuted on the Huawei Pura 80 smartphone series. Also researched on-device and cloud deployment feasibility for digital humans, voice cloning, and AI earbuds.

### Carnegie Mellon University Biorobotics Lab · Mechanical Engineering Intern

Sept–Dec 2019, Pittsburgh, USA.

I designed and fabricated a durable snake robot tail that transmits both power and signals, and designed its stereo-vision head with thermal dissipation evaluated via SOLIDWORKS thermal simulation. For a hexapod, I fabricated carbon-fiber shins using bladder molding and embedded a contact force sensor, reducing shin mass by about **70%** compared with the previous version.

```media
type: image
src: experience/cmu-snake.webp
title: Snake robot tail, stereo-vision head CAD, thermal simulation, and prototype
```

```media
type: image
src: experience/cmu-hexapod.webp
title: Hexapod carbon-fiber shin fabrication and robot hardware
```

## Education

- **Southern University of Science and Technology (SUSTech) · Master’s degree, Intelligent Manufacturing and Robotics (Sept 2021–June 2026, including a leave of absence for startup co-founding).** Admitted ranked 1st in postgraduate recommendation to CLEAR Lab. Focus on legged robot design and control and robot learning. Coursework included autonomous mobile robot navigation, advanced AI, advanced robot control, and numerical analysis.
- **SUSTech · B.Eng., Robotics Engineering (Sept 2017–June 2021).** GPA 3.81, ranked 4th of 45. Coursework included engineering drawing, modern control and optimal estimation, machine design, embedded systems, and soft robotics.

## Patents

- **Method for Determining Robotic Arm Joint Torque and Motion Timing** · Invention patent, first inventor, Nov 2026, pending.
- **Robotic Arm Control Handle and Control Device** · Utility model patent, second inventor, Aug 2026 (`CN202621281388.1`).
- **Remote Teleoperation Device** · Utility model patent, second inventor, Sept 2026 (`CN202621469222.2`).

## Projects

- [Galaxea Open Robotics & Teleoperation Stack](/en/projects/galaxea-open-robotics/): A1Z-T teleoperation architecture, LEMO/G1Z/G1L/A1L motion control & sizing, and primary maintainer of 6 public repositories.
- [Beni Dance](/en/projects/beni-dance/) turns taps into dance moves, lights, and sounds on a physical Beni robot or a simulated one in the browser.
- [MDP3: Multimodal 3D Diffusion Policy](/en/projects/mdp3/): first-author *IEEE Access* (2026) paper achieving **68.7%** average success across 14 manipulation tasks (**+10.9 pp** over DP3).
- [Nezha II: A Wheel-legged Robot](/en/projects/nezha/): mechanical iteration, LQR control, and hardware testing; Guangdong Challenge Cup Special Prize & National Second Prize.
- [WheeledQuad: A Wheel-legged Quadruped](/en/projects/wheeledquad/): mechanical assembly, C++ EtherCAT low-level interface, and finite-state-machine control.
- [Lightweight 5-DoF Robot Arm](/en/projects/lightweight-5dof-robot-arm/): >2 kg payload at <5 kg mass, CAN/RS-485 heterogeneous actuator control, and water-pouring hardware demo.
- [CMU Snake Robot](/en/projects/snake-robot/): power- and signal-carrying tail module and thermally validated stereo-vision head developed at CMU Biorobotics Lab.
- [AR Glasses for Cyclists](/en/projects/ar-glasses-for-riders/): user research, optical display evaluation, and live-data prototyping.
- [Planetary Gear Salad Spinner](/en/projects/salad-spinner/): two-speed planetary transmission design and mechanical simulation.
- [Browse the full project archive](/en/projects/) for earlier course and design prototypes.

## Teaching & Leadership

- **ME424 Modern Control and Optimal Estimation · Teaching Assistant (Sept 2021–Jan 2022).** Recorded, edited, and published course lectures, organized online and in-person office hours, and received an Outstanding Graduate Teaching Assistant award. [Bilibili lecture series](https://space.bilibili.com/474380277/lists/291615?type=series)
- **ME102 CAD and Engineering Drawing · Teaching Assistant (2020–2021).** Taught SOLIDWORKS modeling and gear mechanisms and mentored five student project teams.
- **SUSTech Emergency Rescue Team · Vice Captain.** Organized training for 50+ team members, coordinated Red Cross certification, and provided first-aid support for campus events.
- **SUSTech Wushu Team and Club · President & Founding Captain.** Founded the varsity team and organized regular training, campus performances, and provincial competitions.
- **Shude College Student Union · Deputy Minister of Sports & Arts.** Helped organize cultural and sports events and coached the college’s sports-day formation team.

## Honors & Awards

- 2023: National Second Prize in the 18th Challenge Cup, Special Prize in the 17th Guangdong Challenge Cup, and Third Prize in the World Robot Contest’s Creative Co-Robotics Challenge.
- 2020: [Champion in Innovative Robotic Fish Development at the International Underwater Robot Competition](https://mee.sustech.edu.cn/xinwendongtai/1172.html).
- SUSTech Outstanding Graduate (2021), First-Class Outstanding Student Scholarships (2018, 2019), and College of Engineering Stars of Sports & Arts, Volunteering, and Innovation (2022).
- Champion in Taekwondo Dance at the Guangdong Collegiate Taekwondo Championship (2023), First Prize (Non-Professional Group) at the 17th Guangdong College Dance Competition (2023), Provincial University Games Nangun Champion (2019), and Provincial Collegiate Wushu Taolu Nanquan Champion (2018).

## Skills & Contact

- **Robotics & control** · ROS 2, CAN / EtherCAT / RS-485 communication, MIT impedance control, URDF modeling, ChArUco camera calibration, MCAP data recording and playback, inverse dynamics & convex sizing, MuJoCo / Isaac Sim.
- **Machine learning & programming** · C/C++, Python, PyTorch, Diffusion Policy, MATLAB, Linux, Git, Arduino, ESP, LaTeX.
- **Mechanical design & simulation** · SOLIDWORKS, Fusion 360, MSC Adams, 3D printing. Certified SOLIDWORKS Associate (CSWA, Dassault Systèmes).
- **Languages** · Mandarin, Sichuanese, fluent English, basic Cantonese.

[Email](mailto:lidf2021@mail.sustech.edu.cn) · [GitHub](https://github.com/Undefinedefity) · [Bilibili](https://space.bilibili.com/85452198) · [Zhihu](https://www.zhihu.com/people/li-dai-feng-38)
