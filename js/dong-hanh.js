/* Mây đồng hành: sợi tóc tự vẽ ra theo độ cuộn, nút thắt sáng lên khi tới */
(function () {
  var strand = document.querySelector("#route-info .dh-strand");
  if (!strand) return;
  var knots = Array.prototype.slice.call(strand.querySelectorAll(".dh-knot"));
  var marks = [0.14, 0.5, 0.86];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var ticking = false;
  function update() {
    ticking = false;
    var p = 1;
    if (!reduce.matches) {
      var r = strand.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      if (r.height === 0) return; /* trang đang ẩn */
      p = (vh * 0.85 - r.top) / (r.height + vh * 0.3);
      p = Math.max(0, Math.min(1, p));
    }
    strand.style.setProperty("--dh-draw", p.toFixed(3));
    knots.forEach(function (k, i) { k.classList.toggle("is-on", p >= marks[i]); });
  }
  function request() { if (!ticking) { ticking = true; if (document.hidden) update(); else requestAnimationFrame(update); } }
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  window.addEventListener("hashchange", function () { setTimeout(update, 80); });
  update();
})();
