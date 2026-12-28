# Progress

The homepage now serves the complete experience at the root URL. The duplicate route was removed. The project gallery, service preview, studio section and article covers use nine local WebP files totaling 361,682 bytes. The live image check passed at 1100px and 390px. Earlier measurements below describe the build before these changes.
Initialized Git and verified WebGL2. Recorded desktop and mobile motion. Captured reference, local and comparison images, including all 5% reference checkpoints for 1280 × 800, 390 × 844 and 1024 × 768.

Implemented the homepage, shader, extruded mark, project carousel, mobile drawer, calculator, service sections, articles and footer. Corrected glass luminance, type sizes, panel overlap, timing and section heights in successive passes. See visual-qa.md for numbers.

The production build, lint and strict type checks passed. Deployed app commit 3180bdf to [Vercel](https://position-xero-experience-rebuild.vercel.app/). Verified anonymous HTTP 200 responses, noindex metadata and noindex, nofollow, noarchive response headers on the homepage. No GitHub publication was authorized.

Chromium, Firefox and WebKit passed at 1280 × 800, 1024 × 768, 390 × 844 and 320 × 568, including calculator endpoints, keyboard steps, reverse and forward jumps, refresh and a forced reduced-motion WebGL fallback at 320px. A separate Chromium run tested all six chapter buttons, pointer motion, hover, touch scrolling, mobile menu, Escape, slider tap, rotation and footer disclosure. No runtime or failed HTTP response errors surfaced in the interaction run.

Captured 357 reference and 357 local scroll checkpoints across all 17 sizes during development. Compared the final deployment at 84 checkpoints across four sizes. Rechecked the tablet layout separately. Full-resolution local evidence is excluded from Git. See visual-qa.md for remaining differences. Fine-grained matching of every intermediate frame, complete external destination validation, physical device testing and long-duration memory testing remain open. The assessment does not meet pixel parity.

## Hero follow-up

Added a construction-line intro, animated glass and LED lettering, and the missing South African businesses panel between the opening headline and Demand. Compared desktop and phone captures, then corrected the mobile wordmark height, diagonal tilt and background luminance. Local Chromium checks and production build passed.
