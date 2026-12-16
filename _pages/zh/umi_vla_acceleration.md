---
layout: page
lang: zh-CN
permalink: /zh/projects/umi_vla_acceleration/
title: 跨本体 UMI：VLA 后训练与轨迹加速
description: 通过可穿戴式与移动式 UMI 采集示范，结合跨本体动作重定向、π0.5 微调与 RECAP 离线强化学习，在 B 样条 5× 档位下用 45 秒完成桌面整理测试。
img: assets/img/demos/umi-cross-embodiment.webp
related_publications: false
---

面向书桌、餐桌和梳妆台整理等真实家居任务，我们搭建了**数据采集 → 数据治理 → 模型后训练 → 实机评测**的完整闭环。我们用低成本的可穿戴式和移动式通用操作接口（UMI）采集人类示范，再结合 &pi;<sub>0.5</sub> 微调、RECAP 离线强化学习和 B 样条轨迹加速，让不同构型的机器人复用同一套数据，高速执行操作任务。

<div class="project-kpi-grid">
  <div class="project-kpi-card">
    <div class="project-kpi-value">96% / 80%</div>
    <div class="project-kpi-label">书桌单物体整理成功率（已见物体的新布局 / 未见物体）</div>
  </div>
  <div class="project-kpi-card">
    <div class="project-kpi-value">5&times; 档位</div>
    <div class="project-kpi-label">B 样条轨迹加速：任务用时从 1:54（1&times; 档）缩短至 0:45（5&times; 档）</div>
  </div>
  <div class="project-kpi-card">
    <div class="project-kpi-value">约 700 小时</div>
    <div class="project-kpi-label">10 余套 UMI 设备采集的家居操作数据，单日峰值超过 2,000 条轨迹</div>
  </div>
  <div class="project-kpi-card">
    <div class="project-kpi-value">3.58&times; &rarr; 1.58&times;</div>
    <div class="project-kpi-label">国产加速卡集群的分布式后训练开销（以 8 张 H200 为基准，精度无损）</div>
  </div>
</div>

## 1. 端到端闭环架构

我们将手持采集、机器人遥操作和实机部署整合到同一个四阶段平台。平台统一了 UMI 与遥操作的数据格式，让不同机器人共用模型接口，并将实机执行时的人工纠正数据回流到离线强化学习阶段。

<div class="arch-pipeline" role="region" aria-label="具身智能端到端四阶段闭环架构图">
  <div class="arch-pipeline-header">
    <h3 class="arch-pipeline-title">具身智能四阶段闭环架构</h3>
    <span class="arch-pipeline-subtitle">数据采集 &rarr; 数据治理 &rarr; 模型后训练 &rarr; 实机评测</span>
  </div>

  <div class="arch-stages">
    <div class="arch-stage">
      <span class="arch-stage-num"><i class="fa-solid fa-robot"></i> 01 · 机器人前端与数据采集</span>
      <h4 class="arch-stage-name">可穿戴式与移动式 UMI 设备</h4>
      <ul class="arch-stage-list">
        <li>部署 10 余套手持式与背包式移动 UMI 设备</li>
        <li>实时监测传感器状态，支持遥操作数据采集</li>
        <li>单日峰值超过 2,000 条轨迹，累计约 700 小时家居操作数据</li>
      </ul>
    </div>

    <div class="arch-stage">
      <span class="arch-stage-num"><i class="fa-solid fa-database"></i> 02 · 统一数据平台</span>
      <h4 class="arch-stage-name">数据规范、清洗与标注</h4>
      <ul class="arch-stage-list">
        <li>统一 UMI、第三方机器人和自研机器人的数据格式</li>
        <li>多视角回放轨迹，自动筛除低质量数据</li>
        <li>切分子任务并标注失败模式</li>
      </ul>
    </div>

    <div class="arch-stage">
      <span class="arch-stage-num"><i class="fa-solid fa-microchip"></i> 03 · 分布式训练</span>
      <h4 class="arch-stage-name">VLA 后训练与离线强化学习</h4>
      <ul class="arch-stage-list">
        <li>&pi;<sub>0.5</sub> 微调、RECAP 离线强化学习与视觉历史 KV 缓存</li>
        <li>混合采样 UMI 示范、遥操作和人工纠正数据</li>
        <li>优化国产加速卡训练开销（相对 8 张 H200：3.58&times; &rarr; 1.58&times;）</li>
      </ul>
    </div>

    <div class="arch-stage">
      <span class="arch-stage-num"><i class="fa-solid fa-chart-line"></i> 04 · 实机评测</span>
      <h4 class="arch-stage-name">多视角基准测试</h4>
      <ul class="arch-stage-list">
        <li>按统一标准统计各物体的操作成功率并为每轮任务评分</li>
        <li>同步录制头部与双腕视角的执行过程</li>
        <li>跟踪不同模型检查点和机器人本体上的性能回退</li>
      </ul>
    </div>

  </div>

  <div class="arch-feedback-loop">
    <i class="fa-solid fa-rotate"></i>
    <span>人工纠正闭环：实机失败轨迹和人工干预数据持续回流至统一数据平台，用于 RECAP 离线强化学习。</span>
  </div>
</div>

## 2. 可穿戴式 UMI 硬件与通用动作表示

我们设计了符合人体工学的手持式和可穿戴式移动 UMI 设备，配备胸前相机、一对手持夹爪和紧凑的背包式计算模块。借助与本体无关的通用动作表示，我们能以 **30 FPS** 将同一段人类示范重定向到不同构型的机器人上。

<div class="row mt-3 mb-3">
  <div class="col-sm-12">
    {% include figure.liquid path="assets/img/demos/umi-hardware.jpg" title="可穿戴式移动 UMI 采集设备" class="img-fluid rounded z-depth-1" zoomable=true caption="可穿戴式移动 UMI 采集设备正反面：胸前相机阵列、左右手持夹爪和带通风孔的背包式计算箱。" %}
  </div>
</div>

<div class="project-video-card">
  <video controls playsinline preload="none" poster="{{ '/assets/img/demos/umi-cross-embodiment.webp' | relative_url }}">
    <source src="{{ '/assets/video/demos/umi-cross-embodiment.mp4' | relative_url }}" type="video/mp4">
  </video>
  <div class="project-video-caption">
    <strong>跨本体动作重定向（30 FPS，Rerun）：</strong>从左侧、正面和右侧展示同一段人类示范的三维手部轨迹，以及重定向至 <em>R1 Pro</em>、<em>Unitree G1</em> 和 <em>OmniPicker</em> 的效果。
  </div>
</div>

## 3. VLA 混合后训练与 B 样条轨迹加速（5&times; 档位）

将实时动作分块（RTC）与 **B 样条策略参数化**相结合，双臂机器人能在高速运动时保持轨迹平滑。在同一桌面整理任务的对比测试中，1&times;、3&times; 和 5&times; 三个档位的实际用时分别为 **1 分 54 秒**、**49 秒**和 **45 秒**，执行过程中未出现振荡或物体掉落。

<div class="project-video-card">
  <video controls playsinline preload="none" poster="{{ '/assets/img/demos/bspline-5x-acceleration.webp' | relative_url }}">
    <source src="{{ '/assets/video/demos/bspline-5x-acceleration.mp4' | relative_url }}" type="video/mp4">
  </video>
  <div class="project-video-caption">
    <strong>混合训练与 B 样条策略加速：</strong>并排对比 1&times;（1:54）、3&times;（0:49）和 5&times;（0:45）三个档位的实机表现。各档位均能稳定抓取、平滑减速。
  </div>
</div>

## 4. 仅用 UMI 示范训练的实机泛化表现：书桌整理

即使训练时只使用 UMI 示范，不引入机器人遥操作数据，策略也能精确控制 Z 轴方向的接触动作，抓取修正带、荧光笔等扁薄文具，以及订书机等重心偏置的物体。

<div class="project-video-card">
  <video controls playsinline preload="none" poster="{{ '/assets/img/demos/umi-desk-tidying.webp' | relative_url }}">
    <source src="{{ '/assets/video/demos/umi-desk-tidying.mp4' | relative_url }}" type="video/mp4">
  </video>
  <div class="project-video-caption">
    <strong>仅用 UMI 示范训练的书桌整理策略（5 倍速播放）：</strong>机器人用双臂自主抓取桌面上的扁薄物品和不规则物体，放入多格网状收纳盒。
  </div>
</div>
