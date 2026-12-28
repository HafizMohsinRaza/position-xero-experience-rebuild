# Position Xero experience rebuild

[Live demonstration](https://position-xero-experience-rebuild.vercel.app/)

An independent technical assessment built with Next.js App Router, React, strict TypeScript, Three.js, GLSL and CSS. Codex assisted with the implementation, browser inspection, comparison and documentation.

## Local setup

Use Node 24 and npm. Run `npm ci`, then `npx playwright install chromium` and `npm run dev -- --hostname 127.0.0.1`. Visit http://127.0.0.1:3000/. Run `npm run build` and `npm start` for production mode on a free port.

## Architecture

- app/page.tsx and app/data.ts assemble the sections, navigation and content. app/End.tsx provides the document-flow sections and footer.
- app/scene.ts builds the glass X from an extruded path. A screen-space shader draws the lettering and refracted grid. No model download is required.
- app/timeline.ts controls one sticky stage, camera motion, panel transitions and portfolio perspective. It resizes the canvas on rotation and sleeps between interactions. Mobile has separate composition, menus, range layout and card grids.
- app/Calculator.tsx uses native keyboard and touch inputs. Hidden panels become inert. Reduced motion skips interpolation and the loading animation. CSS supplies a fallback wordmark.

## Verification

Run `node scripts/images.mjs` with the local server running to verify all nine WebP images at desktop and mobile sizes. The script also checks search exclusion and confirms that the former duplicate page returns 404.

Run `npm run lint`, `npm run typecheck`, `npm run test:e2e` and `npm run test:calculator`. Browser tests need the server running. The calculator command runs the integration suite including range endpoints and steps. Installed Playwright browsers are detected at runtime.

Run `npm run capture:reference`, `npm run capture:local` and `npm run compare:visual`. Append `-- 1280x800 390x844` to either capture command for a subset. Set VIDEO=1 for recordings. Set BASE_URL to override the local origin. Captures, recordings, measurements and reports remain under the ignored qa directory.

## Deployment

Run `node scripts/interactions.mjs` for the navigation, touch and footer checks. Run `node scripts/summary.mjs local` after comparison to summarize the 21 scroll frames per size.

Use a separate Vercel project. After checking the linked project, run `npx vercel --prod`. Set BASE_URL to the returned public origin and run `npm run verify:deployment`. Metadata and the global X-Robots-Tag header request exclusion from search. Crawlers can read these instructions. No sitemap, tracking or canonical URL is configured. Noindex is not access control.

## Limitations and interview preparation

The artwork, glass, timing and several content details differ from the rendered reference. External links open public destinations. No original site backend is integrated. The measurements cover emulation only.

See [implementation](docs/implementation.md), [reference observations](docs/reference-analysis.md), [asset provenance](docs/asset-provenance.md), [visual QA](docs/visual-qa.md), [performance](docs/performance.md) and [progress](docs/progress.md).
