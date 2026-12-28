import { chromium } from "playwright";
import fs from "node:fs";
const mode = process.argv[2];
const dir = "qa/sections/" + mode;
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
try {
  const p = await b.newPage({ viewport: { width: 1100, height: 740 } });
  await p.goto(
    (mode === "ref"
      ? "https://www.positionxero.com"
      : process.env.BASE_URL || "http://127.0.0.1:3000") + "/experience",
    { waitUntil: "domcontentloaded" },
  );
  await p.waitForTimeout(5500);
  let n = 0;
  for (const label of [
    "Who you’re working with",
    "The problem",
    "What we do",
    "Why Position Xero",
    "Our process",
    "Industries",
    "Markets",
    "From the blog",
    "Your free website, built in code.",
    "Footer",
    "Hero",
  ]) {
    n++;
    if (label === "Hero") await p.evaluate(() => scrollTo(0, 0));
    else if (label === "Footer")
      await p.evaluate(() => scrollTo(0, document.body.scrollHeight));
    else {
      const target = p
        .getByText(new RegExp("^" + label.replace("’", ".") + "$", "i"))
        .first();
      if (!(await target.count())) {
        console.log("missing", label);
        continue;
      }
      await target.evaluate((el) =>
        scrollBy(0, el.getBoundingClientRect().top - 110),
      );
    }
    await p.waitForTimeout(label === "Hero" ? 3000 : 800);
    let i = 0;
    const timer = setInterval(
      () =>
        p.mouse
          .move(560 + 120 * Math.cos(++i * 0.17), 330 + 55 * Math.sin(i * 0.17))
          .catch(() => {}),
      30,
    );
    try {
      await p.waitForTimeout(660);
      await p.screenshot({ path: dir + "/" + n + ".png", timeout: 80000 });
      console.log(n, label, await p.evaluate(() => scrollY));
    } finally {
      clearInterval(timer);
    }
  }
} finally {
  await b.close();
}
