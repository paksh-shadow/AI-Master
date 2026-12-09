import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/feed",
        destination: "/feed.xml",
      },
    ];
  },
};

export default nextConfig;
