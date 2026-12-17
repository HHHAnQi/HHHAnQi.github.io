# V0.5 QA

- Node syntax checks: main.js and fluid.js passed.
- SHA-1 Git blob integrity checked for all 11 files against local source bytes.
- Offline Chromium (inline HTML/CSS/JS and data URI assets), 1440×1000 and 390×844, reduced-motion enabled: no JS page errors, image decoded at 606 px width, no horizontal overflow, project modal open/Escape close, hue slider and theme switch passed. Screenshots inspected; artwork edge blending refined and rechecked. Browser used CSS fallback; live WebGL and normal-motion verification remain open.
- Local HTTP and public-domain navigation were blocked by the environment. Actual GitHub Pages navigation, persisted theme, complete E2E and production performance not yet verified.
