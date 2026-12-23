(() => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;pointer-events:none;z-index:0;width:100%;height:100%";
  document.body.prepend(canvas);
  const css = document.createElement("style");
  css.textContent =
    "body>header,body>main,body>footer{position:relative;z-index:1}";
  document.head.append(css);

  let width, height, flakes, id, last;
  const random = (lo, hi) => lo + Math.random() * (hi - lo);
  function resize() {
    width = innerWidth;
    height = innerHeight;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.fillStyle = "#f6f7ff";
    const count = Math.min(360, Math.ceil((width * height) / 8500));
    flakes = Array.from({ length: count }, () => {
      const size = random(1.35, 3.35);
      return {
        x: random(-24, width + 24),
        y: random(-5, height + 5),
        size,
        speed: random(42, 94) + size * 20,
        drift: random(7, 28),
        phase: random(0, Math.PI * 2),
        rate: random(0.6, 1.3),
        opacity: random(0.23, 0.89),
      };
    });
  }
  function frame(t) {
    id = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      f.y += dt * f.speed;
      f.phase += dt * f.rate;
      if (f.y > height + 5) {
        f.y -= height + 10;
        f.x = random(-24, width + 24);
      }
      ctx.globalAlpha = f.opacity;
      ctx.beginPath();
      ctx.arc(f.x + f.drift * Math.sin(f.phase), f.y, f.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  function start() {
    cancelAnimationFrame(id);
    canvas.hidden = document.hidden || reduced.matches;
    if (canvas.hidden) return;
    resize();
    last = performance.now();
    id = requestAnimationFrame(frame);
  }
  addEventListener("resize", start);
  document.addEventListener("visibilitychange", start);
  reduced.addEventListener("change", start);
  start();
})();
