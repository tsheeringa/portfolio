import type { MetadataRoute } from "next";

// Cloudflare's managed robots.txt (AI crawler rules) is added in front of this.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://tobiasheeringa.com/sitemap.xml",
  };
}
