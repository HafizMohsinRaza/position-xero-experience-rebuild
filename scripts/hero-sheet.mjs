import sharp from "sharp";
import fs from "node:fs";
let [mode, size] = process.argv.slice(2);
let all = mode === "reference";
let names = all
  ? [
      "1280x800",
      "1440x900",
      "1536x864",
      "1920x1080",
      "1024x768",
      "820x1180",
      "768x1024",
      "390x844",
      "430x932",
    ]
  : [
      ...Array.from({ length: 11 }, (_, i) => "intro" + i),
      "0",
      "idle",
      "right",
      "left",
      "scroll25",
      "scroll60",
      "scroll100",
      "scroll150",
      "scroll220",
      "scroll0",
    ];
const width = all ? 420 : 360,
  height = all ? 264 : 225;
let items = [];
for (let [i, n] of names.entries()) {
  const f = all
    ? "qa/reference/" + n + "-0.png"
    : "qa/hero/" + mode + "/" + size + "-" + n + ".png";
  if (fs.existsSync(f))
    items.push({
      input: await sharp(f)
        .resize(width, height, { fit: "contain" })
        .png()
        .toBuffer(),
      left: (i % 3) * width,
      top: Math.floor(i / 3) * height,
    });
}
await sharp({
  create: {
    width: 3 * width,
    height: Math.ceil(names.length / 3) * height,
    channels: 3,
    background: "#111",
  },
})
  .composite(items)
  .png()
  .toFile("qa/" + mode + size + ".png");
