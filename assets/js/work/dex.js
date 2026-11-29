(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var TYPE_COLORS = {
    normal: "#A4ACAF", fire: "#FB6C6C", water: "#77BDFE", electric: "#FFCE4B", grass: "#48D0B0",
    ice: "#6FD3E6", fighting: "#E0865A", poison: "#A974BC", ground: "#D9B46B", flying: "#8FA8DD",
    psychic: "#F67FA1", bug: "#9CC24B", rock: "#BFAE6E", ghost: "#7B6CB3", dragon: "#7469E0",
    dark: "#6F6A75", steel: "#9FB4C4", fairy: "#EE99C9"
  };

  function art(id) {
    return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/" + id + ".png";
  }
  function isLight(hex) {
    var n = parseInt(hex.slice(1), 16);
    var r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150;
  }

  /* Splash: floating artwork with a little parallax, and a marquee of type chips. */
  var splash = document.getElementById("dex-splash");
  if (!splash) return;

  splash.querySelectorAll(".splash__mon").forEach(function (img) {
    img.style.setProperty("--d", img.getAttribute("data-depth") || "1");
    img.onload = function () { img.classList.add("is-ready"); };
    img.onerror = function () { img.remove(); };
    img.src = art(img.getAttribute("data-art"));
  });

  var track = document.getElementById("dex-marquee");
  if (track) {
    var types = Object.keys(TYPE_COLORS);
    var html = "";
    for (var pass = 0; pass < 2; pass++) {
      types.forEach(function (t) {
        var c = TYPE_COLORS[t];
        html += '<span class="tchip" style="--c:' + c + ";color:" + (isLight(c) ? "#10131a" : "#fff") + '">' + t + "</span>";
      });
    }
    track.innerHTML = html;
  }

  if (reduceMotion) return;
  var raf = 0, nx = 0, ny = 0;
  splash.addEventListener("pointermove", function (e) {
    var r = splash.getBoundingClientRect();
    nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    if (!raf) raf = requestAnimationFrame(function () {
      raf = 0;
      splash.style.setProperty("--px", nx.toFixed(3));
      splash.style.setProperty("--py", ny.toFixed(3));
    });
  });
  splash.addEventListener("pointerleave", function () {
    splash.style.setProperty("--px", "0");
    splash.style.setProperty("--py", "0");
  });
})();
