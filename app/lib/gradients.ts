// Case study gradients drawn as SVG instead of exported .webp images.
// Each mirrors its Figma source frame (1920×720): a base colour, blurred
// ellipses and a grain overlay. Use as a CSS background with
// `background-size: cover`; blur and grain scale with the crop, like the images did.
//
// Figma → SVG: an ellipse rotated 180° at (x, y) with size (w, h) covers
// x-w..x; other rotations use the ellipse's centre and angle from its
// relativeTransform. Figma layer blur radius ≈ 2.45 × SVG stdDeviation (tuned by
// pixel comparison). Grain mimics Figma's multitone noise: fractal noise added
// evenly to each channel, half desaturated, slightly stronger than the export.

type Blob = { cx: number; cy: number; rx: number; ry: number; fill: string; blur: number; rotate?: number };
type Grain = { frequency: number; strength: number; saturation: number };

function gradientSvg(base: string, blobs: Blob[], grain: Grain) {
  const filters = blobs
    .map((b, i) => `<filter id="b${i}" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="5000"><feGaussianBlur stdDeviation="${Math.round(b.blur / 2.45)}"/></filter>`)
    .join("");
  const shapes = blobs
    .map((b, i) => `<ellipse cx="${b.cx}" cy="${b.cy}" rx="${b.rx}" ry="${b.ry}"${b.rotate ? ` transform="rotate(${b.rotate} ${b.cx} ${b.cy})"` : ""} fill="${b.fill}" filter="url(#b${i})"/>`)
    .join("");
  // Partly desaturate the noise and make it opaque, then add it around mid-grey:
  // result = source + strength × (noise − 0.5), the same amount on every channel.
  const s = grain.saturation;
  const noiseMatrix = [
    0.213 + 0.787 * s, 0.715 - 0.715 * s, 0.072 - 0.072 * s, 0, 0,
    0.213 - 0.213 * s, 0.715 + 0.285 * s, 0.072 - 0.072 * s, 0, 0,
    0.213 - 0.213 * s, 0.715 - 0.715 * s, 0.072 + 0.928 * s, 0, 0,
    0, 0, 0, 0, 1,
  ].map(v => +v.toFixed(3)).join(" ");
  const grainFilter =
    `<filter id="g" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="720" color-interpolation-filters="sRGB">` +
    `<feTurbulence type="fractalNoise" baseFrequency="${grain.frequency}" numOctaves="1" seed="7" stitchTiles="stitch" result="t"/>` +
    `<feColorMatrix in="t" type="matrix" values="${noiseMatrix}" result="n"/>` +
    `<feComposite in="n" in2="SourceGraphic" operator="arithmetic" k2="${grain.strength}" k3="1" k4="${-grain.strength / 2}"/></filter>`;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="720" viewBox="0 0 1920 720">` +
    `<defs>${filters}${grainFilter}</defs>` +
    `<g filter="url(#g)"><rect width="1920" height="720" fill="${base}"/>${shapes}</g></svg>`
  );
}

const toCssUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

const GRAIN: Grain = { frequency: 0.6, strength: 0.12, saturation: 0.5 };

// Figma: Claude build › homemade-header-desktop (site version)
export const homemadeGradient = toCssUrl(
  gradientSvg(
    "#0f1431",
    [
      { cx: 812.5, cy: 267.5, rx: 812.5, ry: 404.5, fill: "#2b368f", blur: 400 },
      { cx: 465, cy: 450.5, rx: 954, ry: 351.45, rotate: 150, fill: "#79f1c7", blur: 600 },
    ],
    GRAIN
  )
);
