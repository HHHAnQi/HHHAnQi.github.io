# V0.7 engineering migration

Astro static pages preserve the five existing .html routes. Shared layout, navigation, footer, hero and card components replace repeated markup. React hydrates only MaterialLab; TypeScript manages small DOM interactions. Existing CSS and WebGL shader are retained to preserve the approved visual reference. Draft content schemas are prepared, not wired to published lists until phase two.

Deployment safety: V0.6 root HTML and assets are retained during migration. The existing Pages branch deployment still serves that version. Before switching production, verify Astro build and browser parity, then configure Pages to use an Actions deployment or publish verified dist to the configured branch. Do not claim production migration from a source-only PR.

Run npm install, npm run check, npm run build, npm test, npm run preview. Exact direct dependency versions are pinned; lockfile must be generated and committed after a successful install. Browser parity and WebGL runtime acceptance remain pending.
