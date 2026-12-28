import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const base = process.env.BASE_URL || "http://127.0.0.1:3000";
fs.mkdirSync("qa/images", { recursive: true });
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const width of [1100, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 740 },
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const response = await page.goto(base);
    assert.equal(response.status(), 200);
    assert.match(response.headers()["x-robots-tag"], /noindex/);
    await page.waitForSelector(".ready");
    for (const [name, selector] of [
      ["studio", ".studio"],
      ["blog", ".group6"],
      ["project", ".art2"],
    ]) {
      if (name === "project")
        await page.evaluate(() =>
          scrollTo(
            0,
            (document.querySelector(".journey").offsetHeight * 5.85) / 27.825,
          ),
        );
      else await page.locator(selector).evaluate((el) => el.scrollIntoView());
      await page.waitForTimeout(550);
      await page.screenshot({
        path: "qa/images/" + name + width + ".png",
        timeout: 80000,
      });
    }
    const images = await page.evaluate(async () => {
      const paths = Array.from(document.images, (i) => i.src);
      for (const panel of document.querySelectorAll(".art, .fabrication")) {
        const match =
          getComputedStyle(panel).backgroundImage.match(/url\("([^"]+)"\)/);
        if (match) paths.push(match[1]);
      }
      await Promise.all(
        paths.map(async (path) => {
          const img = new Image();
          img.src = path;
          await img.decode();
        }),
      );
      return new Set(paths).size;
    });
    assert.equal(images, 9);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    assert.deepEqual(errors, []);
    console.log(width, images, "unique images decoded");
    await page.close();
  }
  const r = await browser.newContext();
  assert.equal((await r.request.get(base + "/experience")).status(), 404);
  console.log("Homepage only");
} finally {
  await browser.close();
}
