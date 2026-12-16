---
layout: page
title: Cross-Embodiment UMI &amp; Accelerated VLA Post-Training
description: End-to-end wearable/mobile UMI data infrastructure, cross-embodiment retargeting, π0.5 + RECAP post-training, and 5× B-spline acceleration.
img: assets/img/demos/umi-cross-embodiment.webp
importance: 1
category: embodied-ai
related_publications: false
---

This work establishes a unified **Collection &rarr; Data Curation &rarr; Post-Training &rarr; Real-World Evaluation** pipeline for real-world household manipulation (desk, dining-table, and vanity tidying). By combining low-cost wearable and mobile Universal Manipulation Interface (UMI) hardware with &pi;<sub>0.5</sub> fine-tuning, RECAP offline reinforcement learning, and B-spline trajectory acceleration, a single data foundation transfers across multiple robot embodiments at high execution speed.

<div class="project-kpi-grid">
  <div class="project-kpi-card">
    <div class="project-kpi-value">96% / 80%</div>
    <div class="project-kpi-label">Single-object desk tidying success (seen new layouts / unseen objects)</div>
  </div>
  <div class="project-kpi-card">
    <div class="project-kpi-value">5&times; Speedup</div>
    <div class="project-kpi-label">B-spline policy rollout time reduced from 1:54 (1&times;) to 0:45 (5&times;)</div>
  </div>
  <div class="project-kpi-card">
    <div class="project-kpi-value">~700 hrs</div>
    <div class="project-kpi-label">Household manipulation corpus across 10+ UMI rigs (&gt;2,000 episodes/day peak)</div>
  </div>
  <div class="project-kpi-card">
    <div class="project-kpi-value">3.58&times; &rarr; 1.58&times;</div>
    <div class="project-kpi-label">Distributed post-training overhead on domestic accelerator clusters vs. 8&times; H200 (zero accuracy loss)</div>
  </div>
</div>

## 1. End-to-End Closed-Loop Infrastructure

Rather than maintaining siloed pipelines for handheld data, teleoperation, and deployment, we designed a unified four-stage platform that standardizes UMI and teleoperation formats, shares model interfaces across embodiments, and feeds real-world human corrections back into offline RL post-training.

<div class="arch-pipeline" role="region" aria-label="Four-platform end-to-end closed-loop infrastructure diagram">
  <div class="arch-pipeline-header">
    <h3 class="arch-pipeline-title">Four-Platform Embodied AI Closed-Loop Architecture</h3>
    <span class="arch-pipeline-subtitle">Collection &rarr; Curation &rarr; Post-Training &rarr; Real-World Evaluation</span>
  </div>

  <div class="arch-stages">
    <div class="arch-stage">
      <span class="arch-stage-num"><i class="fa-solid fa-robot"></i> 01 · Robot Frontend &amp; Capture</span>
      <h4 class="arch-stage-name">Wearable &amp; Mobile UMI Fleet</h4>
      <ul class="arch-stage-list">
        <li>Handheld &amp; backpack mobile UMI rigs (10+ deployed units)</li>
        <li>Real-time sensor monitoring &amp; teleoperation capture entry</li>
        <li>&gt;2,000 daily peak episodes, ~700h household corpus</li>
      </ul>
    </div>

    <div class="arch-stage">
      <span class="arch-stage-num"><i class="fa-solid fa-database"></i> 02 · Unified Data Platform</span>
      <h4 class="arch-stage-name">Schema, Cleaning &amp; Labeling</h4>
      <ul class="arch-stage-list">
        <li>Unified format for UMI, third-party &amp; in-house robots</li>
        <li>Multi-view trajectory replay &amp; automated quality filtering</li>
        <li>Sub-task segmentation &amp; failure-mode annotation</li>
      </ul>
    </div>

    <div class="arch-stage">
      <span class="arch-stage-num"><i class="fa-solid fa-microchip"></i> 03 · Distributed Training</span>
      <h4 class="arch-stage-name">VLA Post-Training &amp; Offline RL</h4>
      <ul class="arch-stage-list">
        <li>&pi;<sub>0.5</sub> fine-tuning + RECAP offline RL + KV-cache visual history</li>
        <li>Mixed UMI, teleop &amp; human-correction batches</li>
        <li>Domestic accelerator optimization (3.58&times; &rarr; 1.58&times; vs. 8&times; H200)</li>
      </ul>
    </div>

    <div class="arch-stage">
      <span class="arch-stage-num"><i class="fa-solid fa-chart-line"></i> 04 · Real-World Evaluation</span>
      <h4 class="arch-stage-name">Multi-View Benchmark Suite</h4>
      <ul class="arch-stage-list">
        <li>Standardized per-object success &amp; episode scoring</li>
        <li>Synchronized head + dual-wrist rollout recording</li>
        <li>Regression tracking across checkpoints &amp; embodiments</li>
      </ul>
    </div>

  </div>

  <div class="arch-feedback-loop">
    <i class="fa-solid fa-rotate"></i>
    <span>Human-in-the-Loop Correction Flywheel: Real-world failure rollouts &amp; interventions continuously feed back into Unified Data &amp; RECAP Offline RL</span>
  </div>
</div>

## 2. Wearable UMI Hardware &amp; Universal Action Representation

We developed ergonomic handheld and wearable mobile UMI rigs equipped with chest-mounted cameras, dual wrist grippers, and a compact backpack compute module. A universal embodiment-agnostic action representation maps a single human demonstration at **30 FPS** onto heterogeneous robot morphologies.

<div class="row mt-3 mb-3">
  <div class="col-sm-12">
    {% include figure.liquid path="assets/img/demos/umi-hardware.jpg" title="Wearable Mobile UMI Hardware" class="img-fluid rounded z-depth-1" zoomable=true caption="Front and back views of the wearable mobile UMI data-collection rig: chest camera array, dual handheld grippers, and ventilated backpack compute box." %}
  </div>
</div>

<div class="project-video-card">
  <video controls playsinline preload="none" poster="{{ '/assets/img/demos/umi-cross-embodiment.webp' | relative_url }}">
    <source src="{{ '/assets/video/demos/umi-cross-embodiment.mp4' | relative_url }}" type="video/mp4">
  </video>
  <div class="project-video-caption">
    <strong>Cross-Embodiment Universal Retargeting (30 FPS, Rerun):</strong> One human demonstration synchronously retargeted with 3D bimanual hand trajectories onto four distinct robot platforms: <em>R1 Pro</em>, <em>JD Robot</em>, <em>Unitree G1</em>, and <em>OmniPicker</em>.
  </div>
</div>

## 3. Hybrid VLA Post-Training &amp; 5&times; B-Spline Acceleration

Combining Real-Time Chunking (RTC) with **B-spline policy parameterization** produces smooth, high-speed trajectories on physical dual-arm hardware. Across a side-by-side desktop tidying benchmark, execution time drops from **1:54** (1&times;) to **0:49** (3&times;) and **0:45** (5&times;) without oscillation or object drops.

<div class="project-video-card">
  <video controls playsinline preload="none" poster="{{ '/assets/img/demos/bspline-5x-acceleration.webp' | relative_url }}">
    <source src="{{ '/assets/video/demos/bspline-5x-acceleration.mp4' | relative_url }}" type="video/mp4">
  </video>
  <div class="project-video-caption">
    <strong>Hybrid Training &amp; 5&times; B-Spline Policy Acceleration:</strong> Direct side-by-side rollout comparison at 1&times; (1:54), 3&times; (0:49), and 5&times; (0:45) speed, preserving grasp stability and smooth deceleration.
  </div>
</div>

## 4. Pure-UMI Real-World Generalization (Desk Tidying)

Even when trained purely on UMI demonstrations (zero robot teleoperation), the policy handles challenging flat thin stationery (correction tape, highlighters) and asymmetric-CoM items (stapler) with precise Z-axis contact control.

<div class="project-video-card">
  <video controls playsinline preload="none" poster="{{ '/assets/img/demos/umi-desk-tidying.webp' | relative_url }}">
    <source src="{{ '/assets/video/demos/umi-desk-tidying.mp4' | relative_url }}" type="video/mp4">
  </video>
  <div class="project-video-caption">
    <strong>Pure-UMI Desk Tidying (5&times; playback):</strong> Autonomous bimanual pick-and-place of thin desktop items and irregular objects into a multi-slot mesh organizer.
  </div>
</div>
