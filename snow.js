(() => {
  const canvas = document.createElement("canvas"),
    c = canvas.getContext("2d"),
    reduced = matchMedia("(prefers-reduced-motion: reduce)");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;pointer-events:none;z-index:0;width:100%;height:100%";
  document.body.prepend(canvas);
  const css = document.createElement("style");
  css.textContent =
    "body>header,body>main,body>footer{position:relative;z-index:1}";
  document.head.append(css);
  let flakes = [],
    id,
    last = 0;
  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    flakes = Array.from({ length: Math.min(145, innerWidth / 10) }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: 0.6 + Math.random() * 1.7,
      f: Math.random() * 6,
    }));
  }
  function frame(t) {
    id = requestAnimationFrame(frame);
    if (t - last < 33) return;
    let dt = Math.min(65, t - last) / 1000;
    last = t;
    c.clearRect(0, 0, canvas.width, canvas.height);
    for (const a of flakes) {
      a.y += dt * (8 + a.r * 9);
      if (a.y > canvas.height + 4) a.y = -4;
      c.fillStyle = "rgba(236,232,255," + 0.13 * a.r + ")";
      c.beginPath();
      c.arc(a.x + 14 * Math.sin(a.f + t / 2200), a.y, a.r, 0, 7);
      c.fill();
    }
  }
  function start() {
    cancelAnimationFrame(id);
    resize();
    if (!document.hidden && !reduced.matches) id = requestAnimationFrame(frame);
  }
  addEventListener("resize", resize);
  document.addEventListener("visibilitychange", start);
  reduced.addEventListener("change", start);
  start();
})();
