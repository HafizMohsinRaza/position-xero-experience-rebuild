import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const origin = process.env.BASE_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
fs.mkdirSync("qa/interactions", { recursive: true });
try {
  for (const mobile of [false, true]) {
    const viewport = mobile
      ? { width: 390, height: 844 }
      : { width: 1280, height: 800 };
    const p = await browser.newPage({
      viewport,
      isMobile: mobile,
      hasTouch: mobile,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 200));
    });
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push([r.url(), r.status()]);
    });
    await p.goto(origin + "/experience", {
      waitUntil: "domcontentloaded",
      timeout: 90000,
    });
    const shot = (name) =>
      p.screenshot({
        path: "qa/interactions/" + viewport.width + "-" + name + ".png",
        caret: "initial",
      });
    await shot("load");
    await p.waitForSelector(".ready", { timeout: 90000 });
    await p.waitForTimeout(2800);
    await shot("hero");
    if (mobile) {
      const menu = p.getByLabel("Menu");
      await menu.tap();
      await p.waitForTimeout(700);
      await shot("menu");
      await p.keyboard.press("Escape");
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      await p.waitForTimeout(500);
      const c = await p.context().newCDPSession(p);
      for (let y = 680; y >= 180; y -= 50) {
        await c.send("Input.dispatchTouchEvent", {
          type: y === 680 ? "touchStart" : "touchMove",
          touchPoints: [{ x: 160, y }],
        });
        await p.waitForTimeout(60);
      }
      await c.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
      assert(await p.evaluate(() => scrollY > 0));
      await p.evaluate(() =>
        scrollTo(
          0,
          (13.3 * document.querySelector(".journey").offsetHeight) / 27.825,
        ),
      );
      await p.locator("output").waitFor();
      await p.waitForTimeout(950);
      await shot("calculator");
      const range = p.getByRole("slider").first();
      await range.tap({ position: { x: 200, y: 9 } });
      assert.notEqual(await range.inputValue(), "2500");
      await p.setViewportSize({ width: 844, height: 390 });
      await p.waitForTimeout(500);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth === innerWidth,
        ),
      );
    } else {
      await p.mouse.move(940, 310, { steps: 6 });
      await p.locator("header .pill").hover();
      await shot("hover");
      await p.evaluate(() => scrollTo(0, 1500));
      for (const [name, selector] of [
        ["Proof", ".work"],
        ["Position Zero", ".zero"],
        ["Calculator", ".tool"],
        ["Method", ".method"],
        ["Services", ".service"],
        ["Demand", ".demand"],
      ]) {
        await p
          .getByRole("button", { name, exact: true })
          .click({ timeout: 45000 });
        await p
          .locator(selector + ":visible")
          .first()
          .waitFor({ timeout: 45000 });
        await p.waitForTimeout(1500);
        await shot(name);
      }
    }
    await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await p.waitForTimeout(800);
    await p.locator("summary").click();
    assert(!(await p.locator("details").evaluate((e) => e.open)));
    await p.locator("summary").click();
    await shot("footer");
    console.log(viewport, errors);
    assert.deepEqual(errors, []);
    await p.close();
  }
} finally {
  await browser.close();
}
