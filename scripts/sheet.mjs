import { PNG } from "pngjs";
import fs from "node:fs";
const [dir, size] = process.argv.slice(2),
  [w, h] = size.split("x").map(Number),
  width = w < h ? 138 : 300,
  height = Math.round((width * h) / w),
  cols = w < h ? 7 : 4;
let out = new PNG({
  width: cols * width,
  height: Math.ceil(21 / cols) * height,
});
for (let i = 0; i < 21; i++) {
  let f = "qa/" + dir + "/" + size + "-" + i * 5 + ".png";
  if (!fs.existsSync(f)) continue;
  let im = PNG.sync.read(fs.readFileSync(f));
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      let a =
        (Math.floor((y * h) / height) * w + Math.floor((x * w) / width)) * 4;
      im.data.copy(
        out.data,
        ((Math.floor(i / cols) * height + y) * out.width +
          (i % cols) * width +
          x) *
          4,
        a,
        a + 4,
      );
    }
}
fs.writeFileSync("qa/" + dir + size + ".png", PNG.sync.write(out));
