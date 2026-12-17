import { PNG } from "pngjs";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

// Rasterise the three polygons of the Academy mark with safe maskable margins.
const shapes = [
  [
    [1, 34],
    [17, 5],
    [25, 5],
    [9, 34],
  ],
  [
    [13, 34],
    [26, 10],
    [31, 18],
    [22, 34],
  ],
  [
    [26, 34],
    [33, 22],
    [39, 34],
  ],
];
function inside(x, y, shape) {
  return shape.every(([ax, ay], i) => {
    const [bx, by] = shape[(i + 1) % shape.length];
    return (bx - ax) * (y - ay) >= (by - ay) * (x - ax);
  });
}
function icon(size, mask) {
  const image = new PNG({ width: size, height: size });
  const extent = mask ? 62 : 49;
  for (let i = 0; i < size * size; i++) {
    const total = [0, 0, 0];
    for (let k = 0; k < 4; k++) {
      const x = 20 + (((i % size) + ((k % 2) + 0.5) / 2) / size - 0.5) * extent;
      const y =
        20 +
        ((Math.floor(i / size) + (Math.floor(k / 2) + 0.5) / 2) / size - 0.5) *
          extent;
      const rgb = inside(x, y, shapes[0])
        ? [85, 156, 255]
        : inside(x, y, shapes[1]) || inside(x, y, shapes[2])
          ? [255, 255, 255]
          : [16, 28, 53];
      for (let j = 0; j < 3; j++) total[j] += rgb[j];
    }
    image.data.set([...total.map((v) => Math.round(v / 4)), 255], i * 4);
  }
  const src = mask ? "maskable.png" : "academy-" + size + ".png";
  writeFileSync("dist/" + src, PNG.sync.write(image));
  return {
    src,
    sizes: size + "x" + size,
    type: "image/png",
    purpose: mask ? "maskable" : "any",
  };
}

export function hosted(page) {
  const icons = [icon(192), icon(512), icon(512, true)];
  const manifest = {
    name: "Finance & Consulting Academy",
    short_name: "Academy",
    lang: "en-GB",
    start_url: "./",
    scope: "./",
    id: "./",
    display: "standalone",
    theme_color: "#101c35",
    background_color: "#f5f7fb",
    icons,
  };
  writeFileSync("dist/manifest.webmanifest", JSON.stringify(manifest, null, 2));
  writeFileSync(
    "dist/index.html",
    page.replace(
      '<link rel="icon" href="data:," />',
      '<link rel="manifest" href="./manifest.webmanifest"><link rel="icon" href="./academy-192.png"><link rel="apple-touch-icon" href="./academy-192.png">',
    ),
  );
  const files = [
    "index.html",
    "manifest.webmanifest",
    ...icons.map((i) => i.src),
  ];
  const worker = readFileSync("scripts/worker.js", "utf8").replace(
    "__ASSETS__",
    JSON.stringify(files),
  );
  const hash = createHash("sha256").update(worker);
  for (const file of files) hash.update(readFileSync("dist/" + file));
  writeFileSync(
    "dist/sw.js",
    worker.replace("__HASH__", hash.digest("hex").slice(0, 20)),
  );
  writeFileSync("dist/.nojekyll", "");
}
