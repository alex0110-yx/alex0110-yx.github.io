module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  skippedContentGlobs: ["_site/assets/**/*.html"],
  safelist: {
    standard: [
      "is-open",
      "is-active",
      "is-playing",
      "demo-lightbox-open",
      "demo-clip-btn",
      "demo-modal",
      "demo-modal-backdrop",
      "demo-modal-dialog",
      "demo-modal-video",
      "demo-modal-close",
    ],
    deep: [/^demo-/, /^arch-/, /^highlight-/, /^prior-/],
  },
};
