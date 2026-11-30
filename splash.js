/* 诺里 · 开屏动画控制：播完自动消失，点一下可以跳过 */
(function () {
  var el = document.getElementById('splash');
  var root = document.documentElement;
  if (!el) { root.classList.remove('splashing'); return; }
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var done = false;
  function finish() {
    if (done) return;
    done = true;
    el.classList.add('out');
    root.classList.remove('splashing');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 700);
  }
  var timer = setTimeout(finish, reduce ? 600 : 1750);
  el.addEventListener('pointerdown', function () { clearTimeout(timer); finish(); });
})();
