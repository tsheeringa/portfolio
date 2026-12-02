// Generates smaller copies of images that are larger than any phone can use,
// and writes app/lib/phone-images.json so ResponsiveImage can serve them to
// phones (max-width 767px). Desktop and larger screens keep the originals.
// Run after replacing one of these images: `node scripts/generate-phone-images.mjs`
//
// Widths are sized for 3x phone screens, so the copies stay fully sharp.
// Full-bleed cover backgrounds are deliberately not listed: on a tall phone
// screen they're cropped and scaled up, so they already need the full file.

import { readFile, writeFile, stat } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url);

const images = [
  { src: "/images/homepage_hero_headshot.webp", width: 1080 },
  { src: "/images/thrive-by-five/tb5-hero-mockup-trimmed.webp", width: 1200 },
  { src: "/images/translucia/translucia-hero-mockup-trimmed.webp", width: 1040 },
  { src: "/images/about/about_hero.webp", width: 680 },
];

const manifest = {};
for (const { src, width } of images) {
  const input = new URL(`public${src}`, root);
  const phoneSrc = src.replace(/\.webp$/, ".phone.webp");
  const output = new URL(`public${phoneSrc}`, root);

  await sharp(await readFile(input))
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 90, effort: 6 })
    .toFile(output.pathname);

  const [before, after] = [(await stat(input)).size, (await stat(output)).size];
  manifest[src] = phoneSrc;
  console.log(`${src}: ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB (${width}px)`);
}

await writeFile(new URL("app/lib/phone-images.json", root), JSON.stringify(manifest, null, 2) + "\n");
console.log("Wrote app/lib/phone-images.json");
