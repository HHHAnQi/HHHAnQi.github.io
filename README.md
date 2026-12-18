# anqi. — Creative Personal Space V1.0 release candidate

Reference-led personal portfolio, phase one. Astro static pages with selective React hydration and TypeScript interactions. Five routes: Home, Work, Research, Lab and About. Approved portrait and card artwork retained. No backend or real phase-two project/publication content.

## Development
Node 22. After lockfile is staged: npm ci, npm run dev. Checks: npm run check, npm run build, npm test, npm run test:browser (install Playwright Chromium first).

## Hosting
GitHub Pages serves main/root. Root HTML, _astro and public assets are generated release files, not editing targets. Edit src/ and public/ instead. V1.0 uses the verified CI artifact from run 50218848352. Future releases must build, validate and explicitly promote generated assets to main/root; changing source alone does not publish it.

See docs/DESIGN_REFERENCE.md and docs/RELEASE_V10.md.
