import { chromium } from "playwright";
import fs from "node:fs";
const dir = "qa/hero/intro";
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
try {
  const page = await b.newPage({ viewport: { width: 1280, height: 800 } });
  page.on("console", (m) => {
    if (m.type() === "error") console.error(m.text().slice(0, 500));
  });
  await page.clock.install({ time: new Date(2026, 1, 1) });
  await page.clock.pauseAt(new Date(2026, 1, 1, 0, 0, 2));
  await page.goto("http://127.0.0.1:3000/experience");
  await page.waitForFunction(() => !!document.querySelector(".ready"), null, {
    polling: 100,
    timeout: 30000,
  });
  let previous = 0;
  for (const [i, t] of [
    500, 1400, 1900, 2150, 2400, 2650, 3000, 3400, 4000, 4600, 5300, 6500,
  ].entries()) {
    await page.clock.fastForward(t - previous);
    await page.evaluate(
      (ms) =>
        document.getAnimations().forEach((a) => {
          a.pause();
          a.currentTime = ms;
        }),
      t,
    );
    await page.screenshot({
      path: dir + "/1280x800-" + (i < 11 ? "intro" + i : "0") + ".png",
      caret: "initial",
    });
    previous = t;
  }
} finally {
  await b.close();
}
