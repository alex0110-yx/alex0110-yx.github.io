---
permalink: /assets/js/search-data-zh.js
---
document.querySelector("ninja-keys").data = [
  {% assign pages_zh = site.pages | where: 'lang', 'zh-CN' | sort: 'url' %}
  {% for item in pages_zh %}
    {
      id: {{ item.url | jsonify }},
      title: {{ item.title | jsonify }},
      description: {{ item.description | jsonify }},
      section: "站内导航",
      handler: () => { window.location.href = {{ item.url | relative_url | jsonify }}; },
    },
  {% endfor %}
];
