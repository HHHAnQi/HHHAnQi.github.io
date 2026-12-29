const canvas = $("canvas"),
  ctx = canvas.getContext("2d"),
  hue = $("#hue"),
  btn = $("#play");
let motion = !matchMedia("(prefers-reduced-motion: reduce)").matches,
  seen = false,
  t = 0,
  last = 0,
  frame;
function draw() {
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    d = Math.min(devicePixelRatio, 2),
    mobile = innerWidth <= 700;
  if (
    canvas.width !== Math.round(w * d) ||
    canvas.height !== Math.round(h * d)
  ) {
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
  }
  ctx.setTransform(d, 0, 0, d, 0, 0);
  ctx.clearRect(0, 0, w, h);
  let c = +hue.value,
    glow = ctx.createRadialGradient(
      w * 0.78,
      h * 0.68,
      0,
      w * 0.78,
      h * 0.68,
      w * 0.56,
    );
  glow.addColorStop(0, "hsla(" + c + ",60%,54%,.55)");
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.translate(mobile ? -w * 0.25 : w * 0.26, mobile ? h * 0.8 : h * 0.52);
  ctx.scale(
    mobile ? (w * 1.32) / 850 : (w * 0.78) / 850,
    mobile ? h / 820 : h / 320,
  );
  ctx.globalCompositeOperation = "lighter";
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 52; i++) {
      const u = i / 52,
        k = t + j * 2.08 + u * 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 134 + u * 55);
      ctx.bezierCurveTo(
        285,
        130 * Math.sin(k),
        360,
        -240 + u * 220 + 65 * Math.cos(k),
        527,
        -55 + 95 * Math.sin(k + 1),
      );
      ctx.bezierCurveTo(
        666,
        152 + 105 * Math.sin(k),
        762,
        -104 + 120 * Math.cos(k),
        885,
        -75 + 90 * Math.sin(k + 2),
      );
      ctx.lineWidth = 1.3;
      ctx.strokeStyle =
        "hsla(" +
        (c + j * 39 + u * 35) +
        ",89%,78%," +
        (0.075 + 0.3 * u * u) +
        ")";
      ctx.stroke();
    }
  }
  ctx.restore();
}
function run(now) {
  if (now - last > 32) {
    t += Math.min(now - last, 50) * 0.00042;
    last = now;
    draw();
  }
  frame = requestAnimationFrame(run);
}
function sync() {
  cancelAnimationFrame(frame);
  btn.textContent = motion ? "Pause" : "Play";
  draw();
  if (motion && seen && !document.hidden) frame = requestAnimationFrame(run);
}
btn.onclick = () => {
  motion = !motion;
  sync();
};
hue.oninput = () => {
  $("output").value = hue.value + "°";
  draw();
};
new ResizeObserver(draw).observe(canvas);
new IntersectionObserver(([e]) => {
  seen = e.isIntersecting;
  sync();
}).observe(canvas);
document.addEventListener("visibilitychange", sync);
sync();
