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

/* Ô nhận tin: gửi email lên /api/subscribe */
(function () {
  var form = document.getElementById("subscribeForm");
  if (!form) return;
  var input = document.getElementById("subscribeEmail");
  var msg = document.getElementById("subscribeMsg");
  var btn = form.querySelector("button[type=submit]");
  function say(text, kind) { msg.textContent = text; msg.className = "subscribe__msg" + (kind ? " is-" + kind : ""); }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say("Email chưa đúng, bạn kiểm tra lại nhé.", "error"); input.focus(); return; }
    btn.disabled = true; say("Đang gửi…");
    fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, website: form.elements.website.value })
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok && d.ok, d: d }; }); })
      .then(function (x) {
        if (x.ok) { say(x.d.already ? "Email này đã đăng ký rồi, cảm ơn bạn!" : "Cảm ơn bạn! Tóc Mây sẽ gửi tin cho bạn sớm.", "ok"); form.reset(); }
        else say((x.d && x.d.error) || "Chưa gửi được, bạn thử lại sau nhé.", "error");
      })
      .catch(function () { say("Chưa kết nối được máy chủ, bạn thử lại sau nhé.", "error"); })
      .then(function () { btn.disabled = false; });
  });
})();
