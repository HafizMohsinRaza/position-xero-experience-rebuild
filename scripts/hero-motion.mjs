import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("qa/motion", { recursive: true });
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 900, height: 600 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 400));
  });
  await p.goto(
    (process.env.BASE_URL || "http://127.0.0.1:3000") + "/experience",
  );
  await p.waitForSelector(".ready");
  await p.waitForTimeout(6800);
  const ink = () =>
    p.evaluate(() => {
      const c = document.querySelector(".binary");
      return c
        .getContext("2d")
        .getImageData(0, 0, c.width, c.height)
        .data.some((v) => v > 0);
    });
  await p.mouse.move(170, 160);
  await p.mouse.move(450, 220, { steps: 6 });
  await p.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => resolve())),
  );
  assert(await ink());
  await p.evaluate(async () => {
    const c = document.querySelector(".binary");
    if (getComputedStyle(c).pointerEvents !== "none")
      throw Error("blocked links");
  });
  await p.waitForTimeout(1600);
  assert(!(await ink()));
  for (const y of process.env.TRAIL_ONLY ? [] : [145, 180, 400, 0]) {
    await p.evaluate((y) => scrollTo(0, y), y);
    await p.waitForTimeout(1800);
    assert(
      !(
        (await p.locator(".hero").isVisible()) &&
        (await p.locator(".offer").isVisible())
      ),
    );
    await p.screenshot({ path: "qa/motion/" + y + ".png" });
  }
  assert(await p.locator(".hero").isVisible());
  for (const percent of [6, 15, 37, 48, 62]) {
    await p.evaluate((value) => {
      scrollTo(
        0,
        ((document.documentElement.scrollHeight - innerHeight) * value) / 100,
      );
    }, percent);
    await p.waitForTimeout(1400);
    assert(!(await ink()));
    await p.mouse.move(200 + percent * 3, 260);
    await p.waitForFunction(() => {
      const c = document.querySelector(".binary");
      return (
        c.getBoundingClientRect().top === 0 &&
        c
          .getContext("2d")
          .getImageData(0, 200, 900, 120)
          .data.some((v) => v > 0)
      );
    });
    console.log("Trail active at", percent);
  }
  await p.waitForTimeout(1400);
  const areas = await p.locator(".details section, .last, footer").all();
  assert.equal(areas.length, 10);
  for (const area of areas) {
    await area.evaluate((el) => el.scrollIntoView({ block: "start" }));
    await p.mouse.move(240, 280);
    await p.mouse.move(540, 310);
    await p.waitForTimeout(150);
    assert(!(await ink()), "Unexpected digits over closing content");
  }
  await p.evaluate(() => scrollTo(0, 0));
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.mouse.move(100, 180);
  await p.waitForTimeout(250);
  assert(!(await ink()));
  assert.deepEqual(errors, []);
  console.log("Hero motion checks passed");
} finally {
  await browser.close();
}
