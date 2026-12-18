/* Tự động giảm hiệu ứng nặng (làm mờ nền, đổ bóng, bóng sáng) khi máy chạy dưới ~40 khung/giây.
   Trạng thái được nhớ trong localStorage để lần sau vào đã nhẹ ngay. Gõ ?lite=0 / ?lite=1 vào địa chỉ để tắt/bật thử. */
(function () {
  var KEY = "tm.perf.lite";
  var root = document.documentElement;
  var q = /[?&]lite=([01])/.exec(location.search);
  if (q) { try { localStorage.setItem(KEY, q[1]); } catch (e) {} }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === "1") root.classList.add("perf-lite");
  if (saved === "1" || saved === "0" || window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var slow = 0, frames = 0, last = 0, windowStart = 0, checks = 0;
  function tick(t) {
    if (document.hidden) { frames = 0; windowStart = 0; return requestAnimationFrame(tick); }
    if (!windowStart) windowStart = t;
    frames++;
    if (t - windowStart >= 2000) {
      var fps = frames * 1000 / (t - windowStart);
      frames = 0; windowStart = t; checks++;
      if (checks > 2) {                       /* bỏ qua vài giây đầu: trang còn đang tải */
        slow = fps < 40 ? slow + 1 : 0;
        if (slow >= 3) {                      /* chậm liên tục ~6 giây */
          root.classList.add("perf-lite");
          try { localStorage.setItem(KEY, "1"); } catch (e) {}
          return;
        }
      }
      if (checks > 15 && slow === 0) return;  /* máy ổn: ngừng theo dõi */
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
