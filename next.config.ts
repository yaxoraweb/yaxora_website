import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  async rewrites() {
    return [
      { source: "/terms", destination: "/legal/terms.html" },
      { source: "/privacy", destination: "/legal/privacy.html" },
      { source: "/refund-policy", destination: "/legal/refund-policy.html" },
      { source: "/grievance", destination: "/legal/grievance.html" },
      { source: "/digital-delivery", destination: "/legal/digital-delivery.html" },
    ];
  },
};

export default nextConfig;
