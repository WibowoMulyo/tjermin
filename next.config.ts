import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Fake Store API serves product images from this host.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fakestoreapi.com",
        pathname: "/img/**",
      },
    ],
  },
};

export default nextConfig;
