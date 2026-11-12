import type { MetadataRoute } from "next";

const SITE_URL = "https://tobiasheeringa.com";

// Add new pages and case studies here so search engines can find them.
const paths = [
  "/",
  "/about",
  "/contact",
  "/how-i-built-this",
  "/case-study/homemade",
  "/case-study/mable",
  "/case-study/circuiti",
  "/case-study/thrive-by-five",
  "/case-study/translucia",
  "/case-study/ecosystem",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    priority: path === "/" ? 1 : 0.8,
  }));
}
