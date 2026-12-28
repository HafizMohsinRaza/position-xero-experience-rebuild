import { chromium } from "playwright";
import fs from "node:fs";
const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const results = [];
  for (let run = 0; run < 3; run++) {
    await p.goto(
      (process.env.BASE_URL || "http://127.0.0.1:3000") + "/experience",
      { timeout: 90000 },
    );
    await p.waitForSelector(".ready");
    await p.waitForTimeout(3000);
    results.push(
      await p.evaluate(async () => {
        const nav = performance.getEntriesByType("navigation")[0];
        const gl = document.querySelector("canvas").getContext("webgl2");
        const extension = gl.getExtension("WEBGL_debug_renderer_info");
        const renderer = extension
          ? gl.getParameter(extension.UNMASKED_RENDERER_WEBGL)
          : gl.getParameter(gl.RENDERER);
        let times = [];
        for (let i = 0; i < 61; i++) {
          scrollTo(0, i * 40);
          times.push(
            await new Promise((resolve) => requestAnimationFrame(resolve)),
          );
        }
        const gaps = times
          .slice(1)
          .map((t, i) => t - times[i])
          .sort((a, b) => a - b);
        return {
          renderer,
          loadMs: Math.round(nav.loadEventEnd),
          meanMs: Math.round((times.at(-1) - times[0]) / 60),
          medianMs: Math.round(gaps[29]),
          p95Ms: Math.round(gaps[56]),
          fps: +(60000 / (times.at(-1) - times[0])).toFixed(1),
        };
      }),
    );
  }
  fs.mkdirSync("qa/reports", { recursive: true });
  fs.writeFileSync(
    "qa/reports/performance.json",
    JSON.stringify(results, null, 2),
  );
  console.log(results);
} finally {
  await b.close();
}
