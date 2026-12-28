import { chromium } from "playwright";
import fs from "node:fs";
const dir = process.argv[2] || "local";
fs.mkdirSync("qa/" + dir, { recursive: true });
const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
try {
  for (const [width, height] of [
    [1280, 800],
    [390, 844],
    [1024, 768],
  ]) {
    const p = await b.newPage({
      viewport: { width, height },
      isMobile: width < 768,
      hasTouch: width < 768,
    });
    p.on("pageerror", (e) => console.log(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 500));
    });
    await p.goto(
      (process.env.BASE_URL || "http://127.0.0.1:3000") + "/experience",
      { timeout: 120000 },
    );
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(3200);
    console.log(
      width,
      await p.evaluate(() => [
        document.documentElement.scrollHeight,
        ...[
          ...document.querySelectorAll(
            ".brand,h1,.news,.details section,.last,footer",
          ),
        ].map((e) => {
          let { x, y, width, height } = e.getBoundingClientRect();
          return [x, y, width, height].map(Math.round);
        }),
      ]),
    );
    for (const n of process.argv.length > 3
      ? process.argv.slice(3).map(Number)
      : Array.from({ length: 21 }, (_, i) => i * 5)) {
      await p.evaluate(
        (n) =>
          scrollTo(
            0,
            ((document.documentElement.scrollHeight - innerHeight) * n) / 100,
          ),
        n,
      );
      await p.waitForTimeout(1650);
      await p.screenshot({
        path: "qa/" + dir + "/" + width + "x" + height + "-" + n + ".png",
        timeout: 90000,
      });
    }
    await p.close();
  }
} finally {
  await b.close();
}
