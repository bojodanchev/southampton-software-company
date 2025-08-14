import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "s.wordpress.com" },
      { protocol: "https", hostname: "stripe.com" },
      { protocol: "https", hostname: "www.notion.so" },
      { protocol: "https", hostname: "vercel.com" },
    ],
  },
};

export default nextConfig;
