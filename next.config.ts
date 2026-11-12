import type { NextConfig } from "next";

// Basic security headers. Pages are served by the Worker, so they're set here;
// static files (images, PDF) get the same headers from public/_headers.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Old resume URL, kept working for links already shared
      {
        source: "/Tobias-Heeringa-Product-Designer.pdf",
        destination: "/Tobias-Heeringa-Senior-Product-Designer-Resume.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
