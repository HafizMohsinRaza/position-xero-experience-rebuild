import { chromium, firefox, webkit } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const url = process.env.BASE_URL || "http://127.0.0.1:3000";
if (process.argv[2] === "deployed") assert(url.startsWith("https://"));
const reports = [];
for (const engine of [chromium, firefox, webkit]) {
  if (process.env.ENGINE && engine.name() !== process.env.ENGINE) continue;
  if (!fs.existsSync(engine.executablePath()) && engine !== chromium) {
    console.log(engine.name(), "unavailable");
    continue;
  }
  const browser = await engine.launch(
    engine === chromium ? { args: ["--enable-unsafe-swiftshader"] } : {},
  );
  try {
    for (const [width, height] of [
      [1280, 800],
      [390, 844],
      [320, 568],
      [1024, 768],
    ]) {
      const phone = width < 700;
      let page = await browser.newPage({
        viewport: { width, height },
        hasTouch: phone,
        reducedMotion: width === 320 ? "reduce" : "no-preference",
      });
      page.setDefaultTimeout(60000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (e) => {
        if (e.type() === "error") errors.push(e.text().slice(0, 250));
      });
      if (width === 320)
        await page.addInitScript(() => {
          const get = HTMLCanvasElement.prototype.getContext;
          HTMLCanvasElement.prototype.getContext = function (k, ...args) {
            return k === "webgl2" ? null : get.call(this, k, ...args);
          };
        });
      const response = await page.goto(url + (phone ? "/experience" : "/"), {
        waitUntil: "load",
      });
      assert.equal(response.status(), 200);
      assert.equal(new URL(page.url()).hostname, new URL(url).hostname);
      assert.match(
        response.headers()["x-robots-tag"],
        /noindex, nofollow, noarchive/,
      );
      assert.match(
        await page.locator("meta[name=robots]").getAttribute("content"),
        /noindex/,
      );
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(3000);
      if (width !== 320 && engine === chromium)
        await page.waitForSelector(".ready");
      const info = await page.evaluate(() => ({
        height: document.documentElement.scrollHeight,
        overflow: document.documentElement.scrollWidth - innerWidth,
        load: Math.round(
          performance.getEntriesByType("navigation")[0].loadEventEnd,
        ),
        webgl: !!document.querySelector(".ready"),
        fonts: document.fonts.status,
      }));
      console.log(width, info, errors);
      assert.equal(info.overflow, 0);
      if (phone) {
        await page.getByLabel("Menu").tap();
        await page.locator(".drawer[data-open=true]").waitFor();
        await page.getByLabel("Menu").tap();
      }
      const jump = async (t) => {
        await page.evaluate(
          (t) =>
            scrollTo(
              0,
              (document.querySelector(".journey").offsetHeight * t) / 27.825,
            ),
          t,
        );
        await page.waitForTimeout(600);
      };
      await jump(13.3);
      const ranges = page.getByRole("slider");
      await page.locator("output").waitFor();
      assert.equal(await page.locator("output").innerText(), "R135,000");
      assert.match(await page.locator(".monthly").innerText(), /R11,250.*4\.5/);
      for (let [key, result] of [
        ["Home", "R150"],
        ["End", "R12,000,000"],
        ["Home", "R150"],
        ["ArrowRight", "R720"],
      ]) {
        for (let i = 0; i < 3; i++) await ranges.nth(i).press(key);
        assert.equal(await page.locator("output").innerText(), result);
      }
      await jump(27.9);
      await page.evaluate(() =>
        scrollTo(0, document.documentElement.scrollHeight),
      );
      assert(await page.locator("footer").isVisible());
      await jump(5);
      await page.reload();
      await page.waitForTimeout(900);
      await jump(0);
      if (phone) await page.setViewportSize({ width: height, height: width });
      if (width === 1280)
        info.frameMs = await page.evaluate(async () => {
          const ts = [];
          for (let i = 0; i < 25; i++) {
            scrollTo(0, i * 60);
            ts.push(
              await new Promise((resolve) => requestAnimationFrame(resolve)),
            );
          }
          return Math.round((ts.at(-1) - ts[0]) / 24);
        });
      assert.deepEqual(errors, []);
      reports.push({ browser: engine.name(), width, ...info });
      fs.mkdirSync("qa/reports", { recursive: true });
      fs.writeFileSync(
        "qa/reports/" + new URL(url).hostname + "-" + engine.name() + ".json",
        JSON.stringify(
          reports.filter((r) => r.browser === engine.name()),
          null,
          2,
        ),
      );
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
fs.mkdirSync("qa/reports", { recursive: true });
fs.writeFileSync(
  "qa/reports/" + new URL(url).hostname + ".json",
  JSON.stringify(reports, null, 2),
);
console.log(reports);
