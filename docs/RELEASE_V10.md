# V1.0 phase-one release candidate

Source baseline: 0e3767a424785d57a79ea18bc02e636e6386ebd0. Both CI runs 50218848352 and 50218844167 succeeded. Release artifacts: verified-static-site 17192541704, dependency-lock 17192556603, browser-report 17192951518 (run 50218848352).

Reviewed screenshot contact sheet for all five routes at desktop and mobile Chromium sizes. Home retains approved fashion illustration, brush accent, pink/lilac gradients and four offset cards. Inner pages use restrained styling. Research card image/text overlap is a minor visual refinement item, not a functional failure. Review is qualitative, not pixel-diff parity.

Release scope: phase-one shell, navigation, theme, interactive material lab, metadata, favicon, sitemap and draft content schemas. No fabricated project or research entries. Tests cover routes, images, overflow, navigation, theme persistence, dialog, lab controls and reduced motion. No measured Lighthouse score, cross-engine or physical device GPU benchmark claimed.

Promotion: prepare-release workflow stages the exact verified static artifact and generated lockfile on the feature branch, validates npm ci and build before committing. Merge only after preparation succeeds; then verify Pages deployment on main. Retain V0.6 in history for rollback. No Pages settings change required for current main/root hosting.
