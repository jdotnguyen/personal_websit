(function () {
  "use strict";

  // The embedded app is a fixed 1280x480 canvas: scale it to the bezel.
  var live = document.getElementById("dash-frame");
  if (!live) return;
  var box = live.parentElement;
  function fit() { box.style.setProperty("--dash-scale", (box.clientWidth / 1280).toFixed(4)); }
  fit();
  if (window.ResizeObserver) new ResizeObserver(fit).observe(box);
  else window.addEventListener("resize", fit);
})();
