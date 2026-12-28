import { chromium } from "playwright";
import fs from "node:fs";
const [mode, ...sizes] = process.argv.slice(2);
const dir = "qa/hero/" + mode;
fs.mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const size of sizes) {
    const [width, height] = size.split("x").map(Number);
    const p = await browser.newPage({
      viewport: { width, height },
      isMobile: width < 700,
      hasTouch: width < 700,
    });
    p.on("pageerror", (e) => console.error(e.message));
    p.on("console", (e) => {
      if (e.type() === "error") console.log(e.text().slice(0, 300));
    });
    await p.goto(
      mode === "ref"
        ? "https://www.positionxero.com/experience"
        : process.env.BASE_URL || "http://127.0.0.1:3000",
      { waitUntil: "domcontentloaded", timeout: 90000 },
    );
    const start = Date.now();
    const shot = async (n) => {
      let t = Date.now() - start;
      const capture = () =>
        p.screenshot({
          path: dir + "/" + size + "-" + n + ".png",
          caret: "initial",
          timeout: 90000,
        });
      await capture().catch(async (error) => {
        if (!error.message.includes("Unable to capture screenshot"))
          throw error;
        await p.waitForTimeout(500);
        await capture();
      });
      console.log(size, n, t, Date.now() - start);
    };
    if (process.env.QUICK) {
      await p.waitForTimeout(6800);
      await shot(0);
      await p.close();
      continue;
    }
    if (process.env.FAST) await p.waitForTimeout(6800);
    for (let i = 0; !process.env.FAST && i < 11; i++) {
      await shot("intro" + i);
      await p.waitForTimeout(320);
    }
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(2200);
    await shot(0);
    await p.waitForTimeout(2500);
    await shot("idle");
    await p.mouse.move(width * 0.9, height * 0.75);
    await p.waitForTimeout(1500);
    await shot("right");
    await p.mouse.move(width * 0.1, height * 0.25);
    await p.waitForTimeout(1500);
    await shot("left");
    await p.mouse.move(width * 0.5, height * 0.5);
    for (let n of [25, 60, 100, 150, 220, 0]) {
      await p.evaluate((n) => scrollTo(0, (n * innerHeight) / 100), n);
      await p.waitForTimeout(1800);
      await shot("scroll" + n);
    }
    await p.close();
  }
} finally {
  await browser.close();
}
