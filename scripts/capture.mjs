import { chromium } from "playwright";
import fs from "node:fs";
const mode = process.argv[2],
  dir = "qa/" + mode;
for (const d of [dir, "qa/measurements", "qa/recordings"])
  fs.mkdirSync(d, { recursive: true });
const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
const sizes =
  "1280x800 390x844 1024x768 1920x1080 1536x864 1440x900 1366x768 1024x1366 820x1180 768x1024 430x932 414x896 393x852 375x812 360x800 320x568 844x390".split(
    " ",
  );
try {
  for (let size of process.argv.length > 3 ? process.argv.slice(3) : sizes) {
    let [width, height] = size.split("x").map(Number),
      mobile = width < 768 || height === 390;
    let p = await b.newPage({
      viewport: { width, height },
      hasTouch: mobile,
      isMobile: mobile,
      ...(process.env.VIDEO ? { recordVideo: { dir: "qa/recordings" } } : {}),
    });
    await p.goto(
      (mode === "reference"
        ? "https://www.positionxero.com"
        : process.env.BASE_URL || "http://localhost:3000") + "/experience",
      { waitUntil: "domcontentloaded", timeout: 180000 },
    );
    const shot = (n) =>
      p.screenshot({
        caret: "initial",
        path: dir + "/" + size + "-" + n + ".png",
        timeout: 90000,
      });
    await shot("load");
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(15000);
    await shot("intro");
    fs.writeFileSync(
      "qa/measurements/" + mode + size + ".json",
      JSON.stringify(
        await p.evaluate(() => ({
          height: document.documentElement.scrollHeight,
          ranges: [...document.querySelectorAll("input")].map((e) => [
            e.type,
            e.min,
            e.max,
            e.step,
          ]),
          items: [
            ...document.querySelectorAll(
              "h1,h2,h3,p,a,button,section,footer,canvas",
            ),
          ].map((e) => {
            let { x, y, width, height } = e.getBoundingClientRect(),
              s = getComputedStyle(e);
            return [
              e.tagName,
              e.innerText?.slice(0, 100),
              ...[x, y, width, height].map(Math.round),
              s.fontFamily,
              s.fontSize,
              s.fontWeight,
              s.lineHeight,
              s.letterSpacing,
              s.color,
              e.pathname,
            ];
          }),
        })),
      ),
    );
    for (let n = 0; n <= 100; n += 5) {
      await p.evaluate(
        (n) =>
          scrollTo(
            0,
            ((document.documentElement.scrollHeight - innerHeight) * n) / 100,
          ),
        n,
      );
      await p.waitForTimeout(1650);
      await shot(n);
    }
    if ((mobile && width === 390) || process.env.VIDEO) {
      await p.mouse.wheel(0, -3000);
      await p.waitForTimeout(900);
      await p.evaluate(() => scrollTo(0, 0));
      await p.waitForTimeout(2000);
      for (let delta of [50, 150, 500, 1200, -1900]) {
        await p.mouse.move(width * 0.55, height * 0.35, { steps: 1 });
        await p.mouse.wheel(0, delta);
        await p.waitForTimeout(350);
      }
      await p.evaluate(() => scrollTo(0, 0));
      await p.waitForTimeout(1500);
      if (mobile) {
        await p.touchscreen.tap(width - 32, 32);
        await p.waitForTimeout(900);
        await shot("menu");
        await p.touchscreen.tap(width - 32, 32);
        let c = await p.context().newCDPSession(p);
        await c.send("Input.synthesizeScrollGesture", {
          x: 160,
          y: 500,
          yDistance: -380,
          gestureSourceType: "touch",
        });
        await p.setViewportSize({ width: height, height: width });
      } else await p.mouse.move(width / 2, 36);
      await p.waitForTimeout(900);
      await shot("interaction");
    }
    console.log(size);
    await p.context().close();
  }
} finally {
  await b.close();
}
