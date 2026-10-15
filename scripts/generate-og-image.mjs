// Generates the static social share image at app/opengraph-image.png.
// Run after changing the name, title or background: `node scripts/generate-og-image.mjs`
//
// The image is pre-rendered rather than generated per request because the
// on-demand version failed in production (Satori can't decode WebP, and the
// route fetched its own assets over the network).

import { readFile, writeFile } from "node:fs/promises";
import { createElement as h } from "react";
import sharp from "sharp";
import { ImageResponse } from "next/dist/compiled/@vercel/og/index.node.js";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root));
const toPngDataUrl = async (buf, options = {}) =>
  `data:image/png;base64,${(await sharp(buf, options).png().toBuffer()).toString("base64")}`;

const WIDTH = 1200;
const HEIGHT = 630;

const background = await toPngDataUrl(
  await sharp(await read("public/images/homepage_hero_background.webp"))
    .resize(WIDTH, HEIGHT, { fit: "cover" })
    .toBuffer()
);
const logo = await toPngDataUrl(await read("public/images/portfolio_logo.svg"), { density: 300 });

const image = new ImageResponse(
  h(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "80px",
        position: "relative",
      },
    },
    h("img", {
      src: background,
      width: WIDTH,
      height: HEIGHT,
      style: { position: "absolute", top: 0, left: 0, width: WIDTH, height: HEIGHT },
    }),
    // Dark overlay for text legibility
    h("div", {
      style: { position: "absolute", top: 0, left: 0, width: WIDTH, height: HEIGHT, background: "rgba(0, 3, 12, 0.55)" },
    }),
    h(
      "div",
      { style: { position: "relative", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "32px" } },
      h("img", { src: logo, width: 100, height: Math.round((100 * 52) / 83) }),
      h(
        "div",
        { style: { fontSize: "72px", fontFamily: "Nyght Serif", color: "#fccf9a", lineHeight: 1.1 } },
        "Tobias Heeringa"
      ),
      h(
        "div",
        {
          style: {
            fontSize: "32px",
            fontFamily: "Overused Grotesk",
            color: "#fff5ed",
            opacity: 0.7,
            letterSpacing: "2px",
          },
        },
        "Senior Product Designer — Melbourne"
      )
    )
  ),
  {
    width: WIDTH,
    height: HEIGHT,
    fonts: [
      { name: "Nyght Serif", data: await read("fonts/NyghtSerif-Light.woff"), weight: 300, style: "normal" },
      { name: "Overused Grotesk", data: await read("fonts/OverusedGrotesk-Book.woff"), weight: 400, style: "normal" },
    ],
  }
);

const out = new URL("app/opengraph-image.png", root);
await writeFile(out, Buffer.from(await image.arrayBuffer()));
console.log(`Wrote ${out.pathname}`);
