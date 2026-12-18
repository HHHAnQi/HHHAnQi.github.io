# V0.8 validation gate

Initial V0.7 build and type checks succeeded in runs 50217716548 and 50217697850. New browser checks cover desktop/mobile Chromium, all routes, image decoding, horizontal overflow, theme persistence, dialogs, React controls, legacy hash redirects and reduced motion. Screenshots are captured from actual built HTML. This is not pixel-diff parity, cross-engine coverage, physical WebGL benchmarking or a Lighthouse audit. The new workflow exports verified dist and lockfile only on success. Production remains V0.6 until promotion.
