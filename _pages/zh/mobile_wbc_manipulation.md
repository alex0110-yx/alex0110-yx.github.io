---
layout: page
lang: zh-CN
permalink: /zh/projects/mobile_wbc_manipulation/
title: 基于全身控制（WBC）的移动操作
description: 结合移动式 UMI 的统一全身动作表示与全身控制（WBC），实现策略跨本体部署，在指定餐具整理测试中取得 100% 的端到端成功率。
img: assets/img/demos/mobile-wbc-tableware.webp
related_publications: false
---

真实家居环境中，物品摆放密集，操作空间有限。机器人整理物品时，需要协调底盘移动、躯干姿态调整与双臂精细操作。我们将**移动式 UMI 的统一全身动作表示**与**全身控制**（WBC）相结合，让同一套移动操作策略能在多种商用和自研双臂移动机器人上运行。

<div class="project-kpi-grid">
  <div class="project-kpi-card">
    <div class="project-kpi-value">100%</div>
    <div class="project-kpi-label">指定餐具整理测试的端到端成功率</div>
  </div>
  <div class="project-kpi-card">
    <div class="project-kpi-value">十余条轨迹</div>
    <div class="project-kpi-label">将策略迁移至自研机器人所需的遥操作示范</div>
  </div>
  <div class="project-kpi-card">
    <div class="project-kpi-value">10 件餐具</div>
    <div class="project-kpi-label">在一轮自主操作中收走餐桌上密集摆放的餐具</div>
  </div>
  <div class="project-kpi-card">
    <div class="project-kpi-value">跨本体复用</div>
    <div class="project-kpi-label">同一策略适用于不同构型的轮式双臂机器人</div>
  </div>
</div>

## 第三人称视角：餐桌清理

轮式双臂机器人驶近餐桌，将马克杯、碗、勺子和筷子逐一收进收纳箱。全身控制使底盘与双臂在整个过程中保持协调。

<div class="project-video-card">
  <video controls playsinline preload="none" poster="{{ '/assets/img/demos/mobile-wbc-tableware.webp' | relative_url }}">
    <source src="{{ '/assets/video/demos/mobile-wbc-tableware.mp4' | relative_url }}" type="video/mp4">
  </video>
  <div class="project-video-caption">
    <strong>第三人称视角下的餐桌清理（5 倍速播放）：</strong>移动双臂机器人从餐桌上抓取马克杯、碗和其他餐具，放入收纳箱。
  </div>
</div>

## 三视角同步观测：将餐具精确放入沥水架

在实机餐后整理测试中，机器人需要将不同餐具准确放入标准不锈钢沥水架。它先将黑色碗竖放在间距狭窄的金属隔条之间，再把长柄餐具放入侧面的餐具筒，将大小金属盘对准卡槽逐一竖放，最后在空中**将马克杯翻转 180&deg;**，倒扣在沥水柱上。

<div class="project-video-card">
  <video controls playsinline preload="none" poster="{{ '/assets/img/demos/mobile-wbc-dishrack.webp' | relative_url }}">
    <source src="{{ '/assets/video/demos/mobile-wbc-dishrack.mp4' | relative_url }}" type="video/mp4">
  </video>
  <div class="project-video-caption">
    <strong>沥水架餐具整理（4 倍速播放，单轮用时 79.6 秒）：</strong>主相机、左腕和右腕三个视角同步展示餐具插入窄槽以及马克杯翻转 180&deg; 的过程。
  </div>
</div>

## 关键技术

- **统一的全身动作表示**：在与机器人构型无关的动作空间中，统一描述底盘位移、躯干姿态和双臂末端执行器的位姿，由 WBC 负责执行，使高层策略学习与底层运动学差异解耦。
- **少样本策略迁移**：在大规模 UMI 预训练和离线强化学习的基础上，仅需补充**十余条机器人遥操作轨迹**，就能将策略迁移到自研移动人形机器人上，并泛化到未见过的餐具。
- **复杂双臂协作**：支持双臂间物品交接、双臂同步抓取和食物残留判断。机器人能在一轮连续操作中收走密集摆放的 10 件餐具。我们还在零售补货场景中进行了初步验证。
- **平滑的高频执行**：结合实时动作分块（RTC）与 B 样条轨迹平滑，消除底盘与双臂联动时的运动顿挫。
