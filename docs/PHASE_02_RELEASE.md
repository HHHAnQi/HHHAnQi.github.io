# Phase 2.7 — release preparation

The current hosting model serves generated static files from the root of the `main` branch. The source build is static and does not need a runtime server. Release preparation promotes the successfully built `dist/` output into the root projection, runs the existing CI suite, and deploys through the current GitHub Pages branch source. Preserve the previous root version in Git history for rollback.
