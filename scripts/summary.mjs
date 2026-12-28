import fs from "node:fs";
const dir = process.argv[2] || "local";
const data = JSON.parse(fs.readFileSync("qa/reports/" + dir + ".json"));
const keys = Object.keys(data);
const rows = [
  "# Unmasked comparison",
  "",
  "Whole-frame percentage of pixels over the threshold. Load and interaction frames are excluded from these averages.",
  "",
  "|Size|Frames|Hero|20%|40%|90%|Footer|Mean|",
  "|---|---:|---:|---:|---:|---:|---:|---:|",
];
for (const s of new Set(keys.map((x) => x.split("-")[0]))) {
  const v = keys
    .filter((x) => x.startsWith(s + "-") && /-\d+\.png$/.test(x))
    .map((k) => data[k]);
  if (!v.length) continue;
  const frame = (n) => data[s + "-" + n + ".png"] ?? "—";
  rows.push(
    "|" +
      [
        s,
        v.length,
        ...[0, 20, 40, 90, 100].map(frame),
        (v.reduce((x, y) => x + y, 0) / v.length).toFixed(2),
      ].join("|") +
      "|",
  );
}
fs.writeFileSync("qa/reports/" + dir + ".md", rows.join("\n"));
console.log(rows.join("\n"));
