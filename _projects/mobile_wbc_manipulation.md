---
layout: page
title: Whole-Body Mobile Manipulation (WBC)
description: Unified mobile UMI whole-body action representation and cross-embodiment WBC deployment achieving 100% end-to-end tableware tidying.
img: assets/img/demos/mobile-wbc-tableware.webp
importance: 2
category: embodied-ai
related_publications: false
---

Real-world household tidying requires coordinated base locomotion, torso articulation, and precise bimanual dexterity across clutter and tight geometric tolerances. We built a **unified mobile UMI whole-body action representation** coupled with **Whole-Body Control (WBC)** so that a single mobile manipulation policy transfers seamlessly across multiple commercial and in-house dual-arm mobile platforms.

<div class="project-kpi-grid">
  <div class="project-kpi-card">
    <div class="project-kpi-value">100%</div>
    <div class="project-kpi-label">End-to-end success on designated tableware tidying</div>
  </div>
  <div class="project-kpi-card">
    <div class="project-kpi-value">~10+ Traj</div>
    <div class="project-kpi-label">Few-shot teleop trajectories needed to transfer onto an in-house robot</div>
  </div>
  <div class="project-kpi-card">
    <div class="project-kpi-value">10 Items</div>
    <div class="project-kpi-label">Densely packed dining-table utensils cleared in a single autonomous rollout</div>
  </div>
  <div class="project-kpi-card">
    <div class="project-kpi-value">Multi-Robot</div>
    <div class="project-kpi-label">Policy reuse across heterogeneous wheeled dual-arm embodiments</div>
  </div>
</div>

## Third-Person Tableware Clearing

From a third-person camera, the wheeled dual-arm robot drives up to a dining table and clears mugs, bowls, spoons, and chopsticks into a bin. Base motion and both arms stay coordinated through whole-body control. Playback is 5&times;.

<div class="project-video-card">
  <video controls playsinline preload="none" poster="{{ '/assets/img/demos/mobile-wbc-tableware.webp' | relative_url }}">
    <source src="{{ '/assets/video/demos/mobile-wbc-tableware.mp4' | relative_url }}" type="video/mp4">
  </video>
  <div class="project-video-caption">
    <strong>Third-person tableware clearing (5&times; playback):</strong> The mobile dual-arm robot picks mugs, bowls, and utensils off the dining table and places them in a bin.
  </div>
</div>

## Fine-Grained Dish-Rack Loading (3-View Monitoring)

In this real-world dining cleanup benchmark, the robot performs high-precision multi-step placement into a standard stainless-steel dish rack: slotting a black bowl vertically between narrow metal ribs, dropping long-handled utensils into the side caddy, aligning large and small metallic plates upright into slots, and performing an in-air **180&deg; mug reorientation** to invert the mug cleanly onto a drying post.

<div class="project-video-card">
  <video controls playsinline preload="none" poster="{{ '/assets/img/demos/mobile-wbc-dishrack.webp' | relative_url }}">
    <source src="{{ '/assets/video/demos/mobile-wbc-dishrack.mp4' | relative_url }}" type="video/mp4">
  </video>
  <div class="project-video-caption">
    <strong>Synchronized 3-View Fine-Grained Dish-Rack Tidying (4&times; playback, 79.6 s episode):</strong> Main camera, left wrist, and right wrist views demonstrating tight-clearance slot insertion and 180&deg; mug inversion.
  </div>
</div>

## Key Technical Contributions

- **Unified Whole-Body Mobile Representation**: Formulates base displacement, torso posture, and dual end-effector poses in an embodiment-agnostic action space executed via WBC, decoupling high-level policy learning from low-level kinematic differences.
- **Massive UMI + Few-Shot Teleop + Offline RL Transfer**: Adapts policies to an in-house mobile humanoid using only **~10+ robot teleoperation trajectories** layered atop large-scale UMI pre-training and offline RL, achieving generalization to unseen tableware.
- **Complex Bimanual Coordination**: Supports bimanual handovers, synchronized dual-arm grasping, and leftover-food assessment during dense dining-table clearing (10 cluttered utensils in one continuous rollout), alongside early validation for commercial retail stocking scenarios.
- **Smooth High-Rate Execution**: Integrates Real-Time Chunking (RTC) and B-spline trajectory smoothing to eliminate motion jerk during base-arm coupling.
