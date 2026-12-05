---
title: "星海图开源机器人与遥操系统 · Galaxea Open Robotics"
summary: "独立负责 A1Z-T 同构遥操软件与系统方案，推进 LEMO 双臂精细运控、G1Z/G1L 夹爪及 A1L 凸优化关节选型，担任 6 个公开 GitHub 仓库第一负责人。"
category: "robotics"
year: 2026
featured: 1
cover: "projects/galaxea-open-robotics/architecture.svg"
coverFit: "contain"
coverAlt: "星海图开源机器人与遥操系统架构图，展示 OpenA1Z-T、a1z-t、galaxea_a1z、galaxea_lemo、robot_descriptions 与 CAD_files 六大模块协同关系"
---

## 项目背景与角色

2026 年 3 月加入星海图（Galaxea，2026 年 6 月转正）担任机器人研发工程师，围绕**同构遥操作、高精度运动控制、末端夹爪、关节动力学选型与开源开发者生态**推动多条机器人产品线从原型迭代到系统落地，并担任公司 **6 个公开 GitHub 仓库**的第一负责人。

## 核心工程成果

### 1. A1Z-T 同构遥操作与数采链路
- **整套软件架构与闭环**：独立负责 A1Z-T 同构遥操作软件架构、双臂高频独立控制、夹爪力反馈与 ROS 2 + MCAP 数据采集流程，打通回零、待录制与录制的一键状态切换及量产验收闭环。
- **量化结果**：双臂独立控制将每侧控制频率由约 **160–170 Hz 提升至 200–205 Hz**；实机遥操快速挥动无明显滞后，可约 **20 秒**完成 **2.5 mm** 细扎带穿线；预训练团队实测数采效率提升 **31%**；PVT1.5 整机含配件由 750 g 减重至 650 g（**-13.3%**）。
- **全开源与 SDK 发布**：推动发布软硬件全开源同构遥操作方案（[OpenA1Z-T](https://github.com/userguide-galaxea/OpenA1Z-T)）、配套遥操作设备 A1Z-T 的 SDK（[a1z-t](https://github.com/userguide-galaxea/a1z-t)）及机械臂 A1Z 的 SDK（[galaxea_a1z](https://github.com/userguide-galaxea/galaxea_a1z)）。

### 2. LEMO 双臂平台精细运控与 G0.5 / LeRobot 联调
- **跟踪静差优化**：针对精细遥操中的微动卡顿与突跳，将位置误差积分补偿引入 MIT 控制的前馈力矩项，并建立关节响应与末端轨迹对比基准。
- **量化结果**：运动段关节跟踪 RMSE 从 **2.340° 降至 0.559°**，J6 误差降至 **0.1° 量级**；控制指令到反馈延迟中位数从 **55 ms 降至 15 ms**（缩短 **72.7%**）。
- **夹爪快速开合与平台联调**：优化 G1L 夹爪末端制动与接触力矩保持控制，有效抑制闭合回弹，开合耗时（含启动延迟）由约 **200 ms 缩短至 90 ms**（降幅 **55%**）；完成 A1Z-T 主臂与双臂平台 LEMO（[galaxea_lemo](https://github.com/userguide-galaxea/galaxea_lemo)）集成，参与星海图自研 VLA 模型 G0.5 与 LeRobot 数据接口及真机推理链路联调。

### 3. G1Z 平行二指夹爪研发
- 围绕薄片、圆柱、异形件与低摩擦包装等任务，迭代夹指几何、柔顺指腹与防滑垫复合结构，推进 14 条工程需求落地。
- 基于 **14 种需求、22 种场景**对比测试验证，G1Z 较上一代 G1 夹爪的夹取成功率提升超 **50%**；同时设计制作了带加强筋结构的 3D 打印夹指版本，提升结构刚度与测试迭代效率。

### 4. A1L 机械臂动力学建模与凸优化关节选型
- 结合 URDF 与逆动力学建立全工作空间静力学与动力学模型，综合考虑关节自身增重与对上游各轴的附加力矩代价，引入**凸优化方法**系统性完成各关节模组选型，并开发离线轨迹回放与力矩分析工具。
- 相关方法申请发明专利（第一发明人，受理中）。

### 5. URDF 建模、视觉标定与 6 大公开仓库
- 独立编写机械臂 URDF 导出指南，规范 TCP 与三相机坐标系外参并实现 ROS 2 / RViz 实时鱼眼预览，完善鱼眼相机采集与 ChArUco 标定流程。
- 第一负责维护 6 个公开仓库：
  - **机械臂 A1Z 的 SDK**（[galaxea_a1z](https://github.com/userguide-galaxea/galaxea_a1z)）：A1Z 机械臂 Python / C++ 控制接口
  - **配套遥操作设备 A1Z-T 的 SDK**（[a1z-t](https://github.com/userguide-galaxea/a1z-t)）：单/双臂主从遥操作控制软件
  - **软硬件全开源同构遥操作方案**（[OpenA1Z-T](https://github.com/userguide-galaxea/OpenA1Z-T)）：可 3D 打印舵机遥操主臂与 SocketCAN 通信栈
  - **双臂平台 LEMO 软件栈**（[galaxea_lemo](https://github.com/userguide-galaxea/galaxea_lemo)）：ROS 2 Humble 采集、训练与推理框架
  - **机器人描述文件**（[robot_descriptions](https://github.com/userguide-galaxea/robot_descriptions)）：多机型 URDF 模型、网格与三相机 ROS 2 鱼眼预览
  - **公开结构模型**（[CAD_files](https://github.com/userguide-galaxea/CAD_files)）：公开机器人整机与 G1Z 可打印夹指结构 CAD
