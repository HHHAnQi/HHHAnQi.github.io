const wave = $("#wave");
if (wave) {
  const mird = document.body.classList.contains("mird");
  for (let i = 0; i < 33; i++) {
    const t = i / 32;
    const curve = document.createElementNS(wave.namespaceURI, "path");
    // Sweep two crossing ribbons between the left and right edges.
    const x = 4 + 26 * Math.pow(2 * t - 1, 2),
      y = 44 + 122 * t;
    const path = mird
      ? `M${x} ${y} C${x} ${y - 128} ${300 - x} ${338 - y} ${300 - x} ${210 - y} S${x} ${y + 128} ${x} ${y}Z`
      : `M0 ${65 + 90 * t} C78 ${-27 + 186 * t} 83 ${218 - 52 * t} 145 163 S207 ${-63 + 260 * t} 300 ${44 + 100 * t}`;
    curve.setAttribute("d", path);
    wave.append(curve);
  }
}
