# Anqi Hu — Portfolio / Phase 01

A dependency-free runnable visual prototype for the Quiet Futurism direction. Dark graphite by default, silver-white alternative, canvas-rendered procedural torus, responsive bento layout, section navigation, keyboard command palette, interactive CSS material study, and placeholder detail dialogs. No actual project, research, résumé or contact data is published.

## Run
Open `index.html` in a modern browser, or serve this folder with `python3 -m http.server 8000` and visit http://localhost:8000. No npm install is needed. To host, deploy the folder as a static site (e.g. GitHub Pages).

## Scope and next steps
This is a first visual prototype, not the final Astro/React implementation. Canvas 2D is used for the procedural torus (not WebGL or Three.js); the material study is CSS. After approving the visual direction, migrate into Astro with reusable layouts, design tokens, content collections and selectively hydrated React components. Phase 2 adds verified project case studies, research, experience, writing, résumé and contact information. No backend is needed at this stage.

## Controls
Theme switch, Cmd/Ctrl+K search, Escape to close dialogs, material hue/speed sliders and pause. Reduced motion is respected; canvas animation stops when offscreen or document hidden. Placeholder entries explicitly identify phase 2.