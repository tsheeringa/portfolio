// Case study gradients drawn as SVG instead of exported .webp images.
// Each mirrors its Figma source frame (1920×720): a base colour, blurred
// ellipses and a grain overlay. Use as a CSS background with
// `background-size: cover`; blur and grain scale with the crop, like the images did.
//
// Figma → SVG: an ellipse rotated 180° at (x, y) with size (w, h) covers
// x-w..x, y-h..y. Figma layer blur radius ≈ 2.45 × SVG stdDeviation, and Figma
// noise (size 1.4, 30%) ≈ grain frequency 0.6 at strength 0.1 (both tuned by
// pixel comparison against the Figma frame).

type Blob = { cx: number; cy: number; rx: number; ry: number; fill: string; blur: number };
type Grain = { frequency: number; strength: number };

function gradientSvg(base: string, blobs: Blob[], grain: Grain) {
  const filters = blobs
    .map((b, i) => `<filter id="b${i}" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="5000"><feGaussianBlur stdDeviation="${Math.round(b.blur / 2.45)}"/></filter>`)
    .join("");
  const shapes = blobs
    .map((b, i) => `<ellipse cx="${b.cx}" cy="${b.cy}" rx="${b.rx}" ry="${b.ry}" fill="${b.fill}" filter="url(#b${i})"/>`)
    .join("");
  const grainFilter =
    `<filter id="g" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="720">` +
    `<feTurbulence type="fractalNoise" baseFrequency="${grain.frequency}" numOctaves="1" seed="7" stitchTiles="stitch" result="t"/>` +
    `<feColorMatrix in="t" type="saturate" values="0" result="n"/>` +
    `<feBlend in="SourceGraphic" in2="n" mode="overlay" result="o"/>` +
    `<feComposite in="o" in2="SourceGraphic" operator="arithmetic" k2="${grain.strength}" k3="${1 - grain.strength}"/></filter>`;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="720" viewBox="0 0 1920 720">` +
    `<defs>${filters}${grainFilter}</defs>` +
    `<g filter="url(#g)"><rect width="1920" height="720" fill="${base}"/>${shapes}</g></svg>`
  );
}

const toCssUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// Figma: Claude build › homemade-header-desktop
export const homemadeGradient = toCssUrl(
  gradientSvg(
    "#0f1431",
    [
      { cx: 812.5, cy: 267.5, rx: 812.5, ry: 404.5, fill: "#2b368f", blur: 400 },
      { cx: 474, cy: 566.5, rx: 832, ry: 265.5, fill: "#79f1c7", blur: 600 },
    ],
    { frequency: 0.6, strength: 0.1 }
  )
);
