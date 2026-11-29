(function () {
  "use strict";

  /* ---------------- Small bits ---------------- */

  function setCopyrightYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* Ambient light: the left-edge strip takes the colour of the section in the middle of the screen. */
  function initAmbient() {
    var zones = document.querySelectorAll("[data-ambient-zone]");
    if (!zones.length || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            document.body.setAttribute("data-ambient", entry.target.getAttribute("data-ambient-zone"));
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    zones.forEach(function (z) { io.observe(z); });
  }

  /*
   * Screenshot viewers: a figure marked [data-viewer] with an image, a .choices group of buttons
   * (each with data-src, data-alt, data-description and optionally data-caption), and optional
   * [data-viewer-desc], [data-viewer-caption] (its data-default is the usual caption) and
   * [data-viewer-credit] (shown only for choices that set their own caption).
   */
  function initViewers() {
    document.querySelectorAll("[data-viewer]").forEach(function (viewer) {
      var image = viewer.querySelector("[data-viewer-img]");
      var group = viewer.querySelector(".choices");
      if (!image || !group) return;
      var desc = viewer.querySelector("[data-viewer-desc]");
      var caption = viewer.querySelector("[data-viewer-caption]");
      var credit = viewer.querySelector("[data-viewer-credit]");
      var buttons = group.querySelectorAll("button");
      group.hidden = false;
      buttons.forEach(function (button) {
        button.addEventListener("click", function () {
          buttons.forEach(function (choice) {
            choice.setAttribute("aria-pressed", String(choice === button));
          });
          image.src = button.dataset.src;
          image.alt = button.dataset.alt;
          if (desc) desc.textContent = button.dataset.description;
          if (caption) caption.textContent = button.dataset.caption || caption.dataset.default;
          if (credit) credit.hidden = !button.dataset.caption;
        });
      });
    });
  }

  /* ---------------- Experience toggle ---------------- */

  function initExperienceToggle() {
    var panel = document.getElementById("experience-more");
    var btn = document.getElementById("experience-toggle");
    if (!panel || !btn) return;
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") !== "true";
      panel.classList.toggle("is-expanded", expanded);
      btn.setAttribute("aria-expanded", expanded ? "true" : "false");
      panel.setAttribute("aria-hidden", expanded ? "false" : "true");
      btn.textContent = expanded ? "Hide earlier roles" : "Show earlier roles";
    });
  }

  function init() {
    setCopyrightYear();
    initHeader();
    initAmbient();
    initViewers();
    initExperienceToggle();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
