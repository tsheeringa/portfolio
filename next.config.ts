import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
