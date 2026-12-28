# Performance

A Chromium development run using the software WebGL option and concurrent reference capture recorded 87 ms per animation frame over 24 scroll intervals at 1280 × 800. Navigation load end was 3930 ms at that size, 1817 ms at 390 × 844, 1267 ms at 320 × 568 (forced WebGL fallback) and 1514 ms at 1024 × 768. These are single observations including machine contention. They cannot establish hardware GPU performance or a 60 fps result.

The renderer caps the pixel ratio at 1.6 and the drawing buffer width at 1800. It uses one canvas and two meshes. The render loop sleeps once input settles, skips drawing under the white panel and stops below the sticky section. Cleanup removes listeners, cancels scheduled animation and disposes of geometry, materials and the renderer.

The test harness records browser navigation timing, font readiness, WebGL availability, horizontal overflow and mean frame duration in qa/reports. Physical phones, memory endurance and real GPU throughput remain unverified.
