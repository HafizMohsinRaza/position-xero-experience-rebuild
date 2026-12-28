import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";
import fs from "node:fs";
const mode = process.argv[2];
const dir = "qa/hero/" + mode;
const scores = {};
for (const f of fs.readdirSync(dir)) {
  if (!/-(0|idle|left|right|scroll\d+)\.png$/.test(f)) continue;
  const name = f.slice(0, -4);
  const file = "qa/hero/ref/" + f;
  if (!fs.existsSync(file)) continue;
  const [ref, local] = [file, dir + "/" + f].map((path) =>
    PNG.sync.read(fs.readFileSync(path)),
  );
  const { width, height } = ref;
  const pair = new PNG({ width: width * 2, height });
  PNG.bitblt(ref, pair, 0, 0, width, height, 0, 0);
  PNG.bitblt(local, pair, 0, 0, width, height, width, 0);
  const diff = new PNG({ width, height });
  const percent = (a, b, out) =>
    +(
      (100 *
        pixelmatch(a.data, b.data, out?.data, a.width, a.height, {
          threshold: 0.1,
          includeAA: true,
        })) /
      (a.width * a.height)
    ).toFixed(2);
  const entry = { new: percent(ref, local, diff) };
  const prior = "qa/production/" + f;
  if (fs.existsSync(prior))
    entry.previous = percent(ref, PNG.sync.read(fs.readFileSync(prior)));
  scores[name] = entry;
  fs.mkdirSync(dir + "/pairs", { recursive: true });
  fs.mkdirSync(dir + "/diff", { recursive: true });
  fs.writeFileSync(
    dir + "/pairs/" + f,
    PNG.sync.write(pair, { deflateLevel: 1, filterType: 0 }),
  );
  fs.writeFileSync(
    dir + "/diff/" + f,
    PNG.sync.write(diff, { deflateLevel: 1, filterType: 0 }),
  );
}
console.log(scores);
fs.writeFileSync(dir + "/metrics.json", JSON.stringify(scores, null, 2));
