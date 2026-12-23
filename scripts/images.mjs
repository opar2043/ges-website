// Rebuilds the picture copies the page uses. Run `npm run images` after replacing a source file.
import sharp from "sharp";

const root = "public/images/";
const hero = `${root}hero/hero-engine-bmw`;
for (const width of [384, 640, 828, 1060]) {
  await sharp(`${hero}.webp`).resize({ width }).avif({ quality: 58, effort: 7 }).toFile(`${hero}-${width}.avif`);
}

// Soft edges are baked into the file, so the browser does not have to mask pictures while scrolling.
const stop = (at, opacity) => `<stop offset="${at}" stop-color="#000" stop-opacity="${opacity}"/>`;
const layer = (w, h, axis, stops) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><linearGradient id="g" x1="0" y1="0" ${axis}="1" ${axis === "x2" ? 'y2="0"' : 'x2="0"'}>${stops}</linearGradient><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
const masks = {
  fade: [["x2", stop(0, 0) + stop(0.22, 1) + stop(0.9, 1) + stop(1, 0)], ["y2", stop(0, 0) + stop(0.12, 1) + stop(0.78, 1) + stop(1, 0)]],
  top: [["y2", stop(0, 0) + stop(0.38, 1)]],
  left: [["x2", stop(0.6, 1) + stop(1, 0)], ["y2", stop(0, 0) + stop(0.28, 1) + stop(0.82, 1) + stop(1, 0)]],
  corner: [["x2", stop(0, 0) + stop(0.3, 1)], ["y2", stop(0.66, 1) + stop(1, 0)]],
};
async function soften(file, look, suffix = look) {
  const { width, height } = await sharp(`${root}${file}.webp`).metadata();
  await sharp(`${root}${file}.webp`)
    .ensureAlpha()
    .composite(masks[look].map(([axis, stops]) => ({ input: layer(width, height, axis, stops), blend: "dest-in" })))
    .webp({ quality: 82 })
    .toFile(`${root}${file}-${suffix}.webp`);
}
await Promise.all([
  ...["scenes/bmw-engine-services", "scenes/workshop-engine-bench", "scenes/warranty-shield-engine", "process/refitting-lift", "brands/mercedes-benz-front", "brands/audi-front", "brands/volkswagen-front"].map((f) => soften(f, "fade")),
  soften("scenes/bmw-engine-prices", "corner", "fade"),
  ...["scenes/bmw-engine-compare", "scenes/ges-engine-cover"].map((f) => soften(f, "corner")),
  soften("scenes/pistons", "top"),
  soften("scenes/faq-piston", "left"),
  ...["bmw", "mercedes-benz", "audi", "volkswagen"].map((b) => soften(`brands/${b}-front`, "corner")),
]);
console.log("Pictures rebuilt.");
