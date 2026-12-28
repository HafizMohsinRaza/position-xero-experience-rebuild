import { PNG } from "pngjs";
import match from "pixelmatch";
import fs from "node:fs";
const base = process.argv[2] || "local",
  reports = {};
for (const dir of ["diff", "overlays", "reports", "pairs"])
  fs.mkdirSync("qa/" + dir, { recursive: true });
for (let f of fs.readdirSync("qa/" + base)) {
  if (!fs.existsSync("qa/reference/" + f)) continue;
  let [a, b] = ["reference", base].map((d) =>
    PNG.sync.read(fs.readFileSync("qa/" + d + "/" + f)),
  );
  const { width, height } = a,
    diff = new PNG({ width, height }),
    pair = new PNG({ width: width * 2, height });
  reports[f] = +(
    (match(a.data, b.data, diff.data, width, height, {
      threshold: 0.1,
      includeAA: true,
    }) *
      100) /
    (width * height)
  ).toFixed(3);
  PNG.bitblt(a, pair, 0, 0, width, height, 0, 0);
  PNG.bitblt(b, pair, 0, 0, width, height, width, 0);
  for (let i = 0; i < a.data.length; i++)
    a.data[i] = (a.data[i] + b.data[i]) / 2;
  for (let [dir, img] of [
    ["diff", diff],
    ["overlays", a],
    ["pairs", pair],
  ])
    fs.writeFileSync(
      "qa/" + dir + "/" + f,
      PNG.sync.write(img, { filterType: 0, deflateLevel: 1 }),
    );
  fs.writeFileSync(
    "qa/reports/" + base + ".json",
    JSON.stringify(reports, null, 2),
  );
}
console.log(reports);
