# Visual QA

## Production results

The final deployment was compared with the reference at 21 equally spaced scroll positions per viewport. Means give equal weight to each frame, excluding load, menu and additional interaction images. All values are percentages of differing pixels.

| Viewport | Hero | 20% scroll | 40% scroll | 90% scroll | Footer | Mean |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1280 × 800 | 34.01 | 40.86 | 11.06 | 6.79 | 22.32 | 24.15 |
| 1024 × 768 | 34.96 | 44.22 | 6.63 | 10.86 | 25.86 | 23.31 |
| 390 × 844 | 26.56 | 25.43 | 11.64 | 14.05 | 5.80 | 21.51 |
| 844 × 390 | 39.38 | 26.69 | 9.73 | 36.54 | 15.57 | 23.86 |

Moving the diagonal transition later reduced the 390px difference at 25% scroll from 90.38% to 44.02% in successive deployed runs. A two-column layout for mid-sized screens brought the 844 × 390 mean down from 37.44% to 23.86%. Local tablet comparisons improved from 28.82% to 26.04% at 768 × 1024 and 32.83% to 26.96% at 820 × 1180. At 1024 × 1366 the local mean worsened from 21.57% to 26.62% after revising portrait spacing and timing. Its earlier layout was about 1539px shorter than the reference. The revised spacing brings the overall height closer but does not match all states.

The local matrix spans multiple iterations. Only the four rows above are final production runs. Machine-readable results are in qa/reports/production.json, local.json, tablet.json and semantic.json. The last file records crops as well as whole-screen comparisons. The hero scene region differed by 52.49% on desktop and 64.47% on mobile. The headline regions differed by 12.81% and 29.43%, including the changing background. Using chapter navigation to compare corresponding content yielded 22.33% for Proof, 13.32% for Position Zero, 11.06% for Calculator, 19.34% for Method and 26.32% for Services on desktop. The mobile calculator differed by 9.69%. Use qa/semantic for side-by-side evidence from these checks.

## Development passes

Chromium at DPR 1. The reference runs WebGL with software rendering enabled. PNGJS and Pixelmatch compare the whole frame with threshold 0.1 and include antialiasing. No area is masked. A percentage is the proportion of pixels exceeding that threshold, not a similarity score. Animated states can change between captures, particularly on software WebGL. Video and a browser settling delay do not guarantee a matching frame.

| Viewport and state | First difference | Second difference | Changes and remaining differences |
| --- | ---: | ---: | --- |
| 1280 × 800 hero | 47.517% | 33.831% | Reduced grid and glass luminance, moved bevel edges, adjusted news and logo metrics. The bright lettering and highlights still differ. |
| 390 × 844 hero | 32.917% | 32.291% | Tightened grain and corrected mobile type spacing. Mobile glass remained too light and was adjusted again. |
| 1024 × 768 hero | 36.079% | 35.282% | Matched fixed header inset and news width. Color response varies. |
| 1280 × 800 calculator, 40% | 11.060% | 11.057% | Matched the 560px controls and 92px pitch. The reference had a 40px vertical transition offset. |
| 1280 × 800 process, 90% | 9.653% | 6.787% | Revised earlier section heights and card sizing. Some descriptions wrap differently. |
| 1280 × 800 footer | 20.569% | 22.316% | Shortened the footer and moved the X. The reference CTA overlapped the links during capture. The change increased the measured difference. |
| 390 × 844 footer | 5.787% | 5.795% | Two columns with a disclosure. Social links and text spacing still differ. |

At 1280 × 800 the page height moved from 28754 to 29057 against 29059. The headline box measured (51,595), 461 × 95, the same as the reference. At 390 × 844 the box measured (23,549), 343 × 72, also matching. Mobile height went from 36578 through 37281 to 37151, matching the measured 37151. At 1024 × 768 the measured heading was (41,582), 369 × 76. These matches do not establish identical font rasterization.

At 20% desktop the second capture differed by 50.451%. The perspective panels, background motion and independent illustrations are major sources of error. At 35% mobile the reference still showed the calculator while the reconstruction showed Method. A later correction extended the calculator interval, delayed Method and separated overlapping project descriptions. Header, project, service and menu animation curves remain estimates. The less than 1% objective was not established.

Local evidence lives in qa/reference, qa/local, qa/pairs, qa/overlays, qa/diff and qa/reports. Filenames give viewport and scroll percentage. Pairs have reference on the left. The before and local JSON files preserve the early passes. Later comparison runs replace matching pair and overlay files.

## Hero follow-up

Run node scripts/hero.mjs ref 1280x800 390x844 and repeat with live in place of ref and BASE_URL set to the demo origin. Run node scripts/hero-diff.mjs live for full-frame comparisons with antialiasing included. Files in qa/hero/live/pairs place the reference on the left. Here scroll60 means 60% of one viewport height. Set FAST=1 to omit the intro series. The separate intro-review.mjs script samples the local intro using a controlled browser clock.

The first iteration still showed an overly bright wall, excessive vertical extent on the turning X and a low mobile wordmark. The second pass adjusts all three. Reflections and tilt are reconstructed from rendered observations. Two live animation loops are not phase locked, so differences include lighting changes between captures.

The final shader pass introduces wider ripples and more varied spectral reflections. Use final instead of live in both commands for this capture set. In qa/hero/final/metrics.json the opening sample changed from 36.26% to 16.88% different on desktop and 42.72% to 36.19% on mobile. At one viewport down the differences were 15.05% and 15.08%. Mobile scroll25 still reached 56.36%. Remaining differences include the precise position of the highlights, the shape of refracted letters and the timing of the transition.
Run node scripts/hero-motion.mjs to check mouse trail activation and decay, reduced motion, non-intercepting canvas and hero panel visibility while scrolling down and back. Set BASE_URL to test a deployment. Frames under qa/motion use scroll offsets in CSS pixels at 900 by 600. The binary trail and cyan circular distortion are independent interpretations of the requested effects.
With TRAIL_ONLY=1 the motion check skips hero screenshots. It checks the pointer overlay at 6%, 15%, 37%, 48% and 62% scroll and verifies absence in all eight editorial sections, the closing offer and the footer. Both the event listener and canvas are scoped to the sticky stage.

Run node scripts/sections.mjs ref for rendered reference captures during mouse movement. Use updated in place of ref and set BASE_URL for the demo. Images 1 through 10 in qa/sections cover the closing content. Image 11 captures the return to the hero during scroll recovery. The reference showed no trail across the ten closing areas. Its sampled fading zero over white reached RGB (139, 189, 200). The source teal and fading curve are estimates. Hero lighting, refraction and camera timing remain approximations.
