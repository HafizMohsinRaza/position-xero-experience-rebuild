# Performance

## Production measurement

Three isolated 1280 × 800 Chromium runs on ANGLE SwiftShader scrolled 40 pixels per animation frame over 60 intervals. Before adaptation they yielded 12.0, 12.6 and 12.4 fps. The final implementation measured 27.3, 26.7 and 27.3 fps. All three final runs averaged 37ms per frame, with a 33ms median and a 50ms 95th percentile. Navigation load end was 1973ms on the first visit and 233ms and 260ms on repeat visits. These are headless software measurements. They fall short of the 60 fps target.

After two slow intervals during sustained movement the canvas temporarily renders at 62% of its normal pixel ratio. It returns to full resolution when movement settles. This trades some moving detail for fewer fragment evaluations. Run node scripts/performance.mjs with BASE_URL set to the public origin to reproduce the measurement.

## Early development measurement

A Chromium development run using the software WebGL option and concurrent reference capture recorded 87 ms per animation frame over 24 scroll intervals at 1280 × 800. Navigation load end was 3930 ms at that size, 1817 ms at 390 × 844, 1267 ms at 320 × 568 (forced WebGL fallback) and 1514 ms at 1024 × 768. These are single observations including machine contention. They cannot establish hardware GPU performance or a 60 fps result.

The renderer caps the pixel ratio at 1.6 and the drawing buffer width at 1800. It uses one canvas and two meshes. The render loop sleeps once input settles, skips drawing under the white panel and stops below the sticky section. Cleanup removes listeners, cancels scheduled animation and disposes of geometry, materials and the renderer.

The test harness records browser navigation timing, font readiness, WebGL availability, horizontal overflow and mean frame duration in qa/reports. Physical phones, memory endurance and real GPU throughput remain unverified.
