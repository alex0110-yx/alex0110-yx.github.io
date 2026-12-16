document.addEventListener("DOMContentLoaded", function () {
  var modal = document.getElementById("demoModal");
  var modalVideo = document.getElementById("demoModalVideo");
  var modalTitle = document.getElementById("demoModalTitle");
  var modalCaption = document.getElementById("demoModalCaption");

  // Keep the original GIF-like previews in view only. Native controls work
  // independently of autoplay, including with reduced motion or data saver.
  var previews = document.querySelectorAll(".prior-video");
  if (
    previews.length &&
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !(navigator.connection && navigator.connection.saveData)
  ) {
    var resume = new WeakMap();
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target;
        if (entry.isIntersecting) {
          if (resume.get(video) === false) return;
          resume.set(video, true);
          video.play().catch(function () {
            // The browser may require a tap to play.
          });
        } else if (resume.has(video)) {
          // A manual pause should survive scrolling away and back.
          resume.set(video, !video.paused);
          video.pause();
        }
      });
    });
    previews.forEach(function (video) {
      observer.observe(video);
    });
  }

  function openDemoModal(src, poster, title, caption) {
    if (!modal || !modalVideo || !src) return;
    modalTitle.textContent = title || "Demo Video";
    modalCaption.textContent = caption || "";
    modalCaption.style.display = caption ? "block" : "none";
    if (poster) {
      modalVideo.setAttribute("poster", poster);
    } else {
      modalVideo.removeAttribute("poster");
    }
    modalVideo.src = src;
    modalVideo.muted = true;
    modalVideo.currentTime = 0;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("demo-lightbox-open");
    var playPromise = modalVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(function () {});
    }
  }

  function closeDemoModal() {
    if (!modal || !modalVideo) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("demo-lightbox-open");
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
  }

  // Multi-clip switcher on demo cards
  document.querySelectorAll(".demo-clip-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".demo-card");
      if (!card) return;
      card.querySelectorAll(".demo-clip-btn").forEach(function (b) {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");

      var src = btn.getAttribute("data-src");
      var poster = btn.getAttribute("data-poster");
      var title = btn.getAttribute("data-title");
      var caption = btn.getAttribute("data-caption");
      var meta = btn.getAttribute("data-meta");

      var posterImg = card.querySelector(".demo-media img");
      if (posterImg && poster) {
        posterImg.src = poster;
      }
      var metaBadge = card.querySelector(".demo-badge-meta");
      if (metaBadge && meta) {
        metaBadge.textContent = meta;
      }
      card.querySelectorAll("[data-demo-trigger]").forEach(function (trigger) {
        if (src) trigger.setAttribute("data-src", src);
        if (poster) trigger.setAttribute("data-poster", poster);
        if (title) trigger.setAttribute("data-title", title);
        if (caption) trigger.setAttribute("data-caption", caption);
      });
    });
  });

  // Open modal triggers
  document.querySelectorAll("[data-demo-trigger]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      openDemoModal(
        trigger.getAttribute("data-src"),
        trigger.getAttribute("data-poster"),
        trigger.getAttribute("data-title"),
        trigger.getAttribute("data-caption")
      );
    });
  });

  // Close modal triggers
  if (modal) {
    modal.querySelectorAll("[data-demo-close]").forEach(function (el) {
      el.addEventListener("click", closeDemoModal);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeDemoModal();
    }
  });
});
