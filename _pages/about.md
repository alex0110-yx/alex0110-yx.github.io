---
layout: about
title: about
permalink: /
subtitle: Embodied AI Algorithm Lead at JD Technology (京东科技) · Ph.D. in Robotics

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <p><i class="fa-solid fa-envelope"></i><a href="mailto:yixiang0110@gmail.com">yixiang0110@gmail.com</a></p>
    <p><i class="fa-brands fa-weixin"></i><span>yixiang0110_</span></p>
    <p><i class="fa-brands fa-github"></i><a href="https://github.com/alex0110-yx" target="_blank" rel="noopener noreferrer">github.com/alex0110-yx</a></p>

news: false
selected_papers: true
social: false
---

I am **Yixiang Jin (靳以翔)**, an Embodied AI researcher and engineering leader focused on deploying generalizable robot manipulation systems in real-world environments. I currently serve as the **Embodied Manipulation &amp; Tidying Task Lead** at [**JD Technology (京东科技)**](https://www.jdt.com.cn/), where I lead end-to-end R&amp;D spanning wearable/mobile UMI data infrastructure, VLA post-training and offline RL, and whole-body mobile manipulation (WBC) across heterogeneous robot embodiments.

Previously, I spent three years at [**Samsung R&amp;D Institute China – Beijing**](https://research.samsung.com/src-b), serving as a Robotics Research Scientist (2022–2025) and later **Project Leader (PL)** (2025) leading bimanual dexterous VLA development for humanoid robots. Prior to industry, I was a Postdoctoral Research Assistant at the [University of Bristol](https://www.bristol.ac.uk/) and earned my Ph.D. in Robotics from the [University of Sheffield](https://www.sheffield.ac.uk/) as a recipient of the [RAIN](https://uomrobotics.com/collaborations/rain/) scholarship. Please see my [CV](/cv/) or reach out if you are interested in research collaborations or robotics discussions.

<div class="highlight-tags">
  <span class="highlight-tag">VLA Post-Training &amp; Offline RL</span>
  <span class="highlight-tag">Cross-Embodiment UMI</span>
  <span class="highlight-tag">Whole-Body Mobile Manipulation (WBC)</span>
  <span class="highlight-tag">Bimanual Dexterous Manipulation</span>
</div>

<section class="showcase-section" aria-labelledby="featured-embodied-ai">
  <div class="showcase-section-head">
    <h2 id="featured-embodied-ai">Featured Embodied AI Systems</h2>
    <a class="showcase-section-link" href="{{ '/projects/' | relative_url }}">Project deep dives &rarr;</a>
  </div>

  <div class="demo-grid">
    <!-- Card 1: UMI & VLA Post-Training -->
    <article class="demo-card">
      <button
        type="button"
        class="demo-media"
        data-demo-trigger
        data-src="{{ '/assets/video/demos/umi-cross-embodiment.mp4' | relative_url }}"
        data-poster="{{ '/assets/img/demos/umi-cross-embodiment.webp' | relative_url }}"
        data-title="Cross-Embodiment UMI Retargeting &amp; Universal Representation"
        data-caption="A single wearable UMI trajectory retargeted at 30 FPS in Rerun across four distinct robot embodiments (R1 Pro, JD Robot, Unitree G1, and OmniPicker) with 3D bimanual hand trajectories."
        aria-label="Play Cross-Embodiment UMI demo"
      >
        <img src="{{ '/assets/img/demos/umi-cross-embodiment.webp' | relative_url }}" alt="Cross-Embodiment UMI retargeting across four robots" loading="lazy">
        <span class="demo-badge-cat">UMI · VLA</span>
        <span class="demo-badge-meta">30 FPS · 0:14</span>
        <span class="demo-play-btn" aria-hidden="true"><i class="fa-solid fa-play"></i></span>
      </button>
      <div class="demo-body">
        <h3 class="demo-title">
          <a href="{{ '/projects/umi_vla_acceleration/' | relative_url }}">Cross-Embodiment UMI &amp; Accelerated VLA Post-Training</a>
        </h3>
        <p class="demo-desc">
          End-to-end collection-to-evaluation UMI pipeline with &pi;<sub>0.5</sub> + RECAP offline RL, domestic-cluster acceleration, and 5&times; B-spline policy rollout.
        </p>
        <div class="demo-metrics">
          <span class="demo-metric">96% Seen / 80% Unseen</span>
          <span class="demo-metric">5&times; Speedup (1:54&rarr;0:45)</span>
          <span class="demo-metric">~700h Corpus</span>
        </div>
        <div class="demo-clips" role="group" aria-label="Select clip">
          <button
            type="button"
            class="demo-clip-btn is-active"
            data-src="{{ '/assets/video/demos/umi-cross-embodiment.mp4' | relative_url }}"
            data-poster="{{ '/assets/img/demos/umi-cross-embodiment.webp' | relative_url }}"
            data-meta="30 FPS · 0:14"
            data-title="Cross-Embodiment UMI Retargeting &amp; Universal Representation"
            data-caption="A single wearable UMI trajectory retargeted at 30 FPS in Rerun across four distinct robot embodiments (R1 Pro, JD Robot, Unitree G1, and OmniPicker)."
          >Retargeting</button>
          <button
            type="button"
            class="demo-clip-btn"
            data-src="{{ '/assets/video/demos/bspline-5x-acceleration.mp4' | relative_url }}"
            data-poster="{{ '/assets/img/demos/bspline-5x-acceleration.webp' | relative_url }}"
            data-meta="1×/3×/5× · 2:03"
            data-title="Hybrid Training &amp; 5× B-Spline Policy Acceleration"
            data-caption="Side-by-side comparison of 1× (1:54), 3× (0:49), and 5× (0:45) B-spline policy execution showing smooth trajectories without drops."
          >5&times; B-Spline</button>
          <button
            type="button"
            class="demo-clip-btn"
            data-src="{{ '/assets/video/demos/umi-desk-tidying.mp4' | relative_url }}"
            data-poster="{{ '/assets/img/demos/umi-desk-tidying.webp' | relative_url }}"
            data-meta="5× Speed · 0:48"
            data-title="Pure-UMI Real-World Desk Tidying"
            data-caption="Zero-teleop pure-UMI policy grasping flat thin stationery and irregular objects into a mesh organizer (5× playback)."
          >Pure-UMI Desk</button>
        </div>
        <div class="demo-actions">
          <button
            type="button"
            class="demo-watch-link"
            data-demo-trigger
            data-src="{{ '/assets/video/demos/umi-cross-embodiment.mp4' | relative_url }}"
            data-poster="{{ '/assets/img/demos/umi-cross-embodiment.webp' | relative_url }}"
            data-title="Cross-Embodiment UMI Retargeting &amp; Universal Representation"
            data-caption="A single wearable UMI trajectory retargeted at 30 FPS in Rerun across four distinct robot embodiments (R1 Pro, JD Robot, Unitree G1, and OmniPicker)."
          ><i class="fa-solid fa-circle-play"></i> Watch Demo</button>
          <a class="demo-detail-link" href="{{ '/projects/umi_vla_acceleration/' | relative_url }}">Project Details &rarr;</a>
        </div>
      </div>
    </article>

    <!-- Card 2: Whole-Body Mobile Manipulation (WBC) -->
    <article class="demo-card">
      <button
        type="button"
        class="demo-media"
        data-demo-trigger
        data-src="{{ '/assets/video/demos/mobile-wbc-dishrack.mp4' | relative_url }}"
        data-poster="{{ '/assets/img/demos/mobile-wbc-dishrack.webp' | relative_url }}"
        data-title="Whole-Body Mobile Manipulation — Fine-Grained Dish-Rack Loading"
        data-caption="Synchronized 3-camera monitoring (Main, Left Wrist, Right Wrist) at 4× speed: slotting bowls/plates into narrow wire grids, dropping utensils into the caddy, and flipping a mug 180° onto a drying peg."
        aria-label="Play Whole-Body Mobile Manipulation demo"
      >
        <img src="{{ '/assets/img/demos/mobile-wbc-dishrack.webp' | relative_url }}" alt="Three-view whole-body mobile manipulation dish-rack loading" loading="lazy">
        <span class="demo-badge-cat">WBC · Mobile</span>
        <span class="demo-badge-meta">3-View · 4× · 0:20</span>
        <span class="demo-play-btn" aria-hidden="true"><i class="fa-solid fa-play"></i></span>
      </button>
      <div class="demo-body">
        <h3 class="demo-title">
          <a href="{{ '/projects/mobile_wbc_manipulation/' | relative_url }}">Whole-Body Mobile Manipulation (WBC)</a>
        </h3>
        <p class="demo-desc">
          Unified mobile UMI whole-body action representation enabling cross-embodiment policy reuse, few-shot in-house transfer, and fine-grained tableware loading.
        </p>
        <div class="demo-metrics">
          <span class="demo-metric">100% E2E Tableware</span>
          <span class="demo-metric">~10+ Traj Transfer</span>
          <span class="demo-metric">10 Dense Utensils</span>
        </div>
        <div class="demo-actions">
          <button
            type="button"
            class="demo-watch-link"
            data-demo-trigger
            data-src="{{ '/assets/video/demos/mobile-wbc-dishrack.mp4' | relative_url }}"
            data-poster="{{ '/assets/img/demos/mobile-wbc-dishrack.webp' | relative_url }}"
            data-title="Whole-Body Mobile Manipulation — Fine-Grained Dish-Rack Loading"
            data-caption="Synchronized 3-camera monitoring (Main, Left Wrist, Right Wrist) at 4× speed: slotting bowls/plates into narrow wire grids, dropping utensils into the caddy, and flipping a mug 180° onto a drying peg."
          ><i class="fa-solid fa-circle-play"></i> Watch Demo</button>
          <a class="demo-detail-link" href="{{ '/projects/mobile_wbc_manipulation/' | relative_url }}">Project Details &rarr;</a>
        </div>
      </div>
    </article>
  </div>
</section>

<section class="showcase-section" aria-labelledby="prior-research">
  <div class="showcase-section-head">
    <h2 id="prior-research">Selected Prior Research</h2>
    <a class="showcase-section-link" href="{{ '/publications/' | relative_url }}">Full publication list &rarr;</a>
  </div>

  <div class="prior-grid">
    <a class="prior-card" href="https://sevenfo.github.io/BiDexVLA/" target="_blank" rel="noopener noreferrer">
      <div class="prior-thumb">
        <img src="{{ '/assets/gif/BiDexVLA.gif' | relative_url }}" alt="BiDexVLA humanoid bimanual dexterous grasping" loading="lazy">
      </div>
      <div class="prior-info">
        <span class="prior-venue">Humanoid VLA · PL</span>
        <h3 class="prior-title">BiDexVLA</h3>
        <p class="prior-summary">Hybrid VLA framework for fast, robust bimanual dexterous grasping on humanoid robots.</p>
      </div>
    </a>

    <a class="prior-card" href="https://arxiv.org/pdf/2312.01421" target="_blank" rel="noopener noreferrer">
      <div class="prior-thumb">
        <img src="{{ '/assets/gif/Robot_GPT_Short.gif' | relative_url }}" alt="RobotGPT manipulation learning from ChatGPT" loading="lazy">
      </div>
      <div class="prior-info">
        <span class="prior-venue">IEEE RA-L '24 · 1st Author</span>
        <h3 class="prior-title">RobotGPT</h3>
        <p class="prior-summary">Robot manipulation learning from ChatGPT demonstrations, lifting average task success from 38.5% to 91.5%.</p>
      </div>
    </a>

    <a class="prior-card" href="https://arxiv.org/pdf/2409.08527" target="_blank" rel="noopener noreferrer">
      <div class="prior-thumb">
        <img src="{{ '/assets/gif/Holisitic_Control_Short.gif' | relative_url }}" alt="EHC-MM embodied holistic control for mobile manipulation" loading="lazy">
      </div>
      <div class="prior-info">
        <span class="prior-venue">ICRA '25 · 2nd Author</span>
        <h3 class="prior-title">EHC-MM</h3>
        <p class="prior-summary">Embodied holistic control coordinating mobile base and arm motions for mobile manipulation.</p>
      </div>
    </a>

    <a class="prior-card" href="https://pku-epic.github.io/ASGrasp/" target="_blank" rel="noopener noreferrer">
      <div class="prior-thumb">
        <img src="{{ '/assets/gif/ASGrasp_Short.gif' | relative_url }}" alt="ASGrasp transparent object reconstruction and grasping" loading="lazy">
      </div>
      <div class="prior-info">
        <span class="prior-venue">ICRA '24 · 3rd Author</span>
        <h3 class="prior-title">ASGrasp</h3>
        <p class="prior-summary">Generalizable transparent object reconstruction and 6-DoF grasp detection from active stereo RGB-D.</p>
      </div>
    </a>
  </div>
</section>

{% include demo_modal.liquid %}
