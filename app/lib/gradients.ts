// Page and hero backgrounds drawn as inline SVG instead of exported .webp images.
//
// Source of truth: the Gradient/<Page> components in Figma (Claude build › Gradients),
// exported to gradient-data.json (shapes, transforms, fills, layer blur, blend modes).
// To change a gradient, edit it in Figma and re-export the data; this file translates it:
//
//   Figma                         SVG
//   frame / component fill        <rect> under the children (clipped)
//   rectangle / ellipse / vector  <rect> / <ellipse> / <path> with transform="matrix(…)"
//   solid / linear / radial fill  fill colour / <linearGradient> / <radialGradient>,
//                                 gradientTransform = inverse of Figma's gradientTransform
//   layer blur radius             feGaussianBlur stdDeviation = radius ÷ 2.45 (tuned by
//                                 pixel comparison; Figma's own SVG export renders darker)
//   layer opacity / soft light    opacity / mix-blend-mode on the shape's group
//   Noise effect                  not translated: the shared grain.svg overlay is used instead

import data from "./gradient-data.json";

type Matrix = number[][]; // Figma 2 × 3: [[a, c, e], [b, d, f]]
type Paint = {
  type: string;
  opacity: number;
  color?: number[];
  stops?: number[][];
  t?: Matrix;
};
type Node = {
  type: string;
  w: number;
  h: number;
  t: Matrix;
  opacity: number;
  blend: string;
  fills: Paint[];
  blur?: number;
  clip?: boolean;
  paths?: string[];
  radius?: number;
  children?: Node[];
};

export type GradientName = keyof typeof data;
export type Breakpoint = "desktop" | "mobile";

const n = (v: number) => +v.toFixed(3);
const rgb = (c: number[]) => `rgb(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)})`;
const svgMatrix = (t: Matrix) => `matrix(${n(t[0][0])} ${n(t[1][0])} ${n(t[0][1])} ${n(t[1][1])} ${n(t[0][2])} ${n(t[1][2])})`;

function invert(t: Matrix): Matrix {
  const [[a, c, e], [b, d, f]] = t;
  const det = a * d - b * c;
  return [
    [d / det, -c / det, (c * f - d * e) / det],
    [-b / det, a / det, (b * e - a * f) / det],
  ];
}

function buildSvg(root: Node, prefix: string) {
  const defs: string[] = [];
  let id = 0;
  const next = (kind: string) => `${prefix}${kind}${id++}`;

  const paintFill = (p: Paint) => {
    if (p.type === "SOLID" && p.color) {
      const alpha = p.color[3] * p.opacity;
      return `fill="${rgb(p.color)}"${alpha < 1 ? ` fill-opacity="${n(alpha)}"` : ""}`;
    }
    const gid = next("g");
    const stops = (p.stops ?? [])
      .map((s) => `<stop offset="${n(s[0])}" stop-color="${rgb(s.slice(1))}" stop-opacity="${n(s[4] * p.opacity)}"/>`)
      .join("");
    const gt = svgMatrix(invert(p.t!));
    defs.push(
      p.type === "GRADIENT_RADIAL"
        ? `<radialGradient id="${gid}" cx="0.5" cy="0.5" r="0.5" gradientTransform="${gt}">${stops}</radialGradient>`
        : `<linearGradient id="${gid}" x1="0" y1="0.5" x2="1" y2="0.5" gradientTransform="${gt}">${stops}</linearGradient>`
    );
    return `fill="url(#${gid})"`;
  };

  const shape = (node: Node, fill: string) => {
    if (node.type === "ELLIPSE") return `<ellipse cx="${n(node.w / 2)}" cy="${n(node.h / 2)}" rx="${n(node.w / 2)}" ry="${n(node.h / 2)}" ${fill}/>`;
    if (node.type === "VECTOR") return (node.paths ?? []).map((d) => `<path d="${d}" ${fill}/>`).join("");
    return `<rect width="${n(node.w)}" height="${n(node.h)}"${node.radius ? ` rx="${node.radius}"` : ""} ${fill}/>`;
  };

  const render = (node: Node, isRoot = false): string => {
    let inner = node.fills.map((p) => shape({ ...node, type: node.children ? "RECTANGLE" : node.type }, paintFill(p))).join("");
    if (node.children) {
      inner += node.children.map((c) => render(c)).join("");
      if (node.clip && !isRoot) {
        const cid = next("c");
        defs.push(`<clipPath id="${cid}"><rect width="${n(node.w)}" height="${n(node.h)}"/></clipPath>`);
        inner = `<g clip-path="url(#${cid})">${inner}</g>`;
      }
    }
    if (isRoot) return inner;
    const attrs: string[] = [`transform="${svgMatrix(node.t)}"`];
    if (node.opacity < 1) attrs.push(`opacity="${n(node.opacity)}"`);
    const blend = node.blend === "SOFT_LIGHT" ? "soft-light" : null;
    if (blend) attrs.push(`style="mix-blend-mode:${blend}"`);
    if (node.blur) {
      const fid = next("f");
      defs.push(
        `<filter id="${fid}" x="-1" y="-1" width="3" height="3" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${n(node.blur / 2.45)}"/></filter>`
      );
      // Filter on an inner group so it applies in the shape's own (unrotated) space
      inner = `<g filter="url(#${fid})">${inner}</g>`;
    }
    return `<g ${attrs.join(" ")}>${inner}</g>`;
  };

  // Figma's soft light is the "pegtop" formula: b + a(2s − 1)·b(1 − b) for source s at
  // alpha a. Browsers use the W3C formula, which is identical when s ≤ 0.5 (darkening)
  // but brightens dark areas far more when s > 0.5. For the lightening channels we work
  // in the inverted image instead (invert, soft-light with 1 − s, invert back), where the
  // same change becomes a darkening and the W3C result matches Figma exactly.
  const invertRect = `<rect width="${root.w}" height="${root.h}" fill="#fff" style="mix-blend-mode:difference"/>`;
  const softLight = (child: Node): string => {
    const fill = child.fills.length === 1 ? child.fills[0] : null;
    const rootOpaque = root.fills.some((p) => p.type === "SOLID" && p.opacity === 1 && (p.color?.[3] ?? 1) === 1);
    if (child.blend !== "SOFT_LIGHT" || !fill || fill.type !== "SOLID" || !fill.color || !rootOpaque) return render(child);
    const s = fill.color.slice(0, 3);
    const lighten = s.map((v) => v > 0.5);
    if (!lighten.some(Boolean)) return render(child);
    const withColour = (c: number[]) => render({ ...child, fills: [{ ...fill, color: [...c, fill.color![3]] }] });
    let out = invertRect + withColour(s.map((v, i) => (lighten[i] ? 1 - v : 0.5))) + invertRect;
    if (lighten.some((l) => !l)) out += withColour(s.map((v, i) => (lighten[i] ? 0.5 : v)));
    return out;
  };

  const body =
    root.fills.map((p) => shape({ ...root, type: "RECTANGLE" }, paintFill(p))).join("") +
    (root.children ?? []).map(softLight).join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${root.w}" height="${root.h}" viewBox="0 0 ${root.w} ${root.h}">` +
    `<defs>${defs.join("")}</defs>${body}</svg>`
  );
}

const cache = new Map<string, string>();

/** The gradient as an SVG string */
export function gradientSvg(name: GradientName, bp: Breakpoint) {
  const key = `${name}:${bp}`;
  if (!cache.has(key)) {
    const prefix = `${String(name).replace(/\W/g, "").toLowerCase()}${bp[0]}`;
    cache.set(key, buildSvg((data[name] as Record<Breakpoint, Node>)[bp], prefix));
  }
  return cache.get(key)!;
}

/** The gradient as a CSS url() for background-image */
export function gradientUrl(name: GradientName, bp: Breakpoint) {
  return `url("data:image/svg+xml,${encodeURIComponent(gradientSvg(name, bp))}")`;
}
