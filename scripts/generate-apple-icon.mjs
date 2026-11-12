// Generates app/apple-icon.png (the icon iPhones use when the site is saved to the
// home screen): the TH logo centred on the site background.
// Run after changing the logo: `node scripts/generate-apple-icon.mjs`

import { readFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const SIZE = 180;
const LOGO_WIDTH = 120;

const logo = await sharp(await readFile(new URL("public/images/portfolio_logo.svg", root)), { density: 600 })
  .resize({ width: LOGO_WIDTH })
  .png()
  .toBuffer();

const out = new URL("app/apple-icon.png", root);
await sharp({ create: { width: SIZE, height: SIZE, channels: 4, background: "#00030c" } })
  .composite([{ input: logo, gravity: "center" }])
  .png()
  .toFile(out.pathname);

console.log(`Wrote ${out.pathname}`);
