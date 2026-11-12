// Case study gradients drawn as SVG instead of exported .webp images.
// Each mirrors its Figma source frame (1920×720): a base colour, blurred
// ellipses. Use as a CSS background with
// `background-size: cover`.
//
// Figma → SVG: an ellipse rotated 180° at (x, y) with size (w, h) covers
// x-w..x; other rotations use the ellipse's centre and angle from its
// relativeTransform. Figma layer blur radius ≈ 2.45 × SVG stdDeviation (tuned by
// pixel comparison against the live images; Figma's own SVG export renders
// noticeably darker in browsers). Grain is a separate fixed-size overlay
// (public/gradients/grain-*.svg) layered on top.

type Blob = { cx: number; cy: number; rx: number; ry: number; fill: string; blur: number; rotate?: number };

function gradientSvg(base: string, blobs: Blob[]) {
  const filters = blobs
    .map((b, i) => `<filter id="b${i}" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="5000"><feGaussianBlur stdDeviation="${Math.round(b.blur / 2.45)}"/></filter>`)
    .join("");
  const shapes = blobs
    .map((b, i) => `<ellipse cx="${b.cx}" cy="${b.cy}" rx="${b.rx}" ry="${b.ry}"${b.rotate ? ` transform="rotate(${b.rotate} ${b.cx} ${b.cy})"` : ""} fill="${b.fill}" filter="url(#b${i})"/>`)
    .join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="720" viewBox="0 0 1920 720">` +
    `<defs>${filters}</defs>` +
    `<rect width="1920" height="720" fill="${base}"/>${shapes}</svg>`
  );
}

const toCssUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// Figma: Claude build › homemade-header-desktop (site version)
export const homemadeGradient = toCssUrl(
  gradientSvg(
    "#0f1431",
    [
      { cx: 812.5, cy: 267.5, rx: 812.5, ry: 404.5, fill: "#2b368f", blur: 400 },
      { cx: 465, cy: 450.5, rx: 954, ry: 351.45, rotate: 150, fill: "#79f1c7", blur: 600 },
    ]
  )
);
