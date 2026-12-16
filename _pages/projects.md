---
layout: page
title: projects
permalink: /projects/
description: Core embodied AI systems and real-world robot manipulation projects.
nav: true
nav_order: 3
horizontal: false
---

<div class="projects">
  {% assign featured_projects = site.projects | where: "category", "embodied-ai" | sort: "importance" %}
  <div class="row row-cols-1 row-cols-md-2">
    {% for project in featured_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</div>
