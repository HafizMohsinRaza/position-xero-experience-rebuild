import { PNG } from "pngjs";
import match from "pixelmatch";
import fs from "node:fs";
const destination = "qa/semantic";
fs.mkdirSync(destination, { recursive: true });
const read = (file) => PNG.sync.read(fs.readFileSync("qa/" + file + ".png"));
const results = {};
function check(name, ref, screen, x = 0, y = 0, w = ref.width, h = ref.height) {
  const [a, b] = [ref, screen].map((source) => {
    const target = new PNG({ width: w, height: h });
    PNG.bitblt(source, target, x, y, w, h, 0, 0);
    return target;
  });
  const pair = new PNG({ width: w * 2, height: h });
  PNG.bitblt(a, pair, 0, 0, w, h, 0, 0);
  PNG.bitblt(b, pair, 0, 0, w, h, w, 0);
  results[name] = {
    rect: [x, y, w, h],
    percent: +(
      (match(a.data, b.data, null, w, h, { threshold: 0.1, includeAA: true }) *
        100) /
      (w * h)
    ).toFixed(3),
  };
  fs.writeFileSync(
    destination + "/" + name + ".png",
    PNG.sync.write(pair, { filterType: 0, deflateLevel: 1 }),
  );
}
for (const [size, width, state, n] of [
  ["1280x800", 1280, "hero", 0],
  ["1280x800", 1280, "Demand", 5],
  ["1280x800", 1280, "Proof", 10],
  ["1280x800", 1280, "Position Zero", 35],
  ["1280x800", 1280, "Calculator", 40],
  ["1280x800", 1280, "Method", 50],
  ["1280x800", 1280, "Services", 65],
  ["1280x800", 1280, "footer", 100],
  ["390x844", 390, "hero", 0],
  ["390x844", 390, "calculator", 35],
  ["390x844", 390, "footer", 100],
]) {
  const ref = read("reference/" + size + "-" + n),
    screen = read(
      width === 390 && state === "footer"
        ? "production/390x844-100"
        : "interactions/" + width + "-" + state,
    );
  check(size + "-" + state, ref, screen);
  if (state === "hero") {
    if (width === 1280) {
      check("desktop-header", ref, screen, 40, 35, 1200, 55);
      check("desktop-headline", ref, screen, 49, 592, 265, 100);
      check("desktop-scene", ref, screen, 287, 110, 708, 620);
    } else {
      check("mobile-header", ref, screen, 10, 21, 370, 48);
      check("mobile-headline", ref, screen, 21, 546, 210, 80);
      check("mobile-scene", ref, screen, 12, 273, 366, 320);
    }
  }
}
fs.writeFileSync("qa/reports/semantic.json", JSON.stringify(results, null, 2));
console.log(results);
