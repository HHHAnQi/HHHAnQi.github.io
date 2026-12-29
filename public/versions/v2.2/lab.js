const stage = $("#stage"),
  board = $("canvas"),
  ctx = board.getContext("2d");
const hue = $("#hue"),
  period = $("#period"),
  play = $("#play"),
  expand = $("#expand");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let paused = reduced.matches,
  visible = false,
  phase = 0,
  frame,
  last = 0;

function render() {
  const w = board.width,
    h = board.height,
    color = hue.valueAsNumber;
  ctx.setTransform(w / 1000, 0, 0, h / 430, 0, 0);
  const background = ctx.createRadialGradient(657, 282, 22, 657, 282, 645);
  background.addColorStop(0, "hsl(" + color + " 54% 29%)");
  background.addColorStop(1, "hsl(" + color + " 45% 11%)");
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 1000, 430);
  ctx.globalCompositeOperation = "lighter";
  // The crest drifts horizontally. Each strand bends around a slightly different fold.
  const crest = 630 + 46 * Math.sin(phase);
  for (let band = 0; band < 2; band++) {
    for (let i = 0; i <= 92; i++) {
      const u = i / 92,
        a = phase + u * 1.6 + band * 1.4;
      const y = band
        ? 226 + u * 78 + 28 * Math.sin(a)
        : 62 + u * 148 + 24 * Math.sin(a);
      const edge = Math.pow(1 - u, 16);
      ctx.beginPath();
      ctx.moveTo(-30, 465 - u * 47 + 42 * Math.sin(a));
      ctx.bezierCurveTo(
        125,
        410 + 42 * Math.sin(a),
        305,
        -58 + u * 198 + band * 280 + 70 * Math.cos(a),
        crest,
        y,
      );
      ctx.bezierCurveTo(
        crest + 154,
        y + (band ? 137 : 265) - 128 * u + 19 * Math.sin(a),
        820,
        200 + band * 160 + 60 * Math.sin(a),
        1040,
        57 + band * 170 + u * 93 + 40 * Math.sin(a),
      );
      ctx.strokeStyle =
        "hsla(" +
        (color + band * 8 + (1 - band) * 51 + u * 16) +
        ",90%,75%," +
        (0.16 + edge * 0.42 + 0.07 * Math.cos(5 * u + a)) +
        ")";
      ctx.lineWidth = 0.93 + edge * 0.65;
      ctx.stroke();
    }
  }
}
function tick(now) {
  if (now - last >= 1000 / 45) {
    if (last)
      phase =
        (phase + ((now - last) * Math.PI * 2) / (1000 * period.valueAsNumber)) %
        (Math.PI * 2);
    last = now;
    render();
  }
  frame = requestAnimationFrame(tick);
}
function refresh() {
  cancelAnimationFrame(frame);
  last = 0;
  play.textContent = paused ? "Play" : "Pause";
  play.setAttribute("aria-label", play.textContent);
  play.dataset.paused = String(paused);
  $("#status").textContent = paused ? "Paused" : "Live experiment";
  $("output[for=hue]").value = hue.value + "°";
  $("output[for=period]").value = period.value + "s";
  hue.style.setProperty("--ring", "hsl(" + hue.value + " 70% 53%)");
  period.style.setProperty(
    "--progress",
    (100 * (period.value - period.min)) / (period.max - period.min) + "%",
  );
  render();
  if (!paused && visible && !document.hidden)
    frame = requestAnimationFrame(tick);
}
play.onclick = () => {
  paused = !paused;
  refresh();
};
hue.oninput = period.oninput = refresh;
$("#reset").onclick = () => {
  phase = 0;
  hue.value = hue.defaultValue;
  period.value = period.defaultValue;
  paused = reduced.matches;
  refresh();
};
reduced.onchange = () => {
  paused = reduced.matches;
  refresh();
};
new ResizeObserver(() => {
  const scale = Math.min(devicePixelRatio, 2);
  board.width = Math.round(board.clientWidth * scale);
  board.height = Math.round(board.clientHeight * scale);
  render();
}).observe(board);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  refresh();
}).observe(board);
document.addEventListener("visibilitychange", refresh);
refresh();

function updateExpand() {
  const on =
    document.fullscreenElement === stage ||
    stage.classList.contains("expanded");
  expand.setAttribute("aria-pressed", String(on));
  expand.setAttribute(
    "aria-label",
    on ? "Exit fullscreen" : "Enter fullscreen",
  );
  expand
    .querySelector("path")
    .setAttribute(
      "d",
      on
        ? "M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"
        : "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
    );
}
function fallback(on) {
  stage.classList.toggle("expanded", on);
  for (const node of document.querySelectorAll(
    "header,footer,.intro,.notes,.experiment .row",
  ))
    node.inert = on;
  updateExpand();
  expand.focus({ preventScroll: true });
}
expand.onclick = async () => {
  if (stage.classList.contains("expanded")) return fallback(false);
  if (document.fullscreenElement) return document.exitFullscreen();
  try {
    await stage.requestFullscreen();
  } catch {
    fallback(true);
  }
};
document.addEventListener("fullscreenchange", updateExpand);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && stage.classList.contains("expanded"))
    fallback(false);
});
