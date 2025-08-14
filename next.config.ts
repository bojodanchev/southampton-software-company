import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "s.wordpress.com" },
      { protocol: "https", hostname: "bombshelter-bul.vercel.app" },
      { protocol: "https", hostname: "svarka-modern.vercel.app" },
      { protocol: "https", hostname: "thumbmagic-ai.vercel.app" },
    ],
  },
};

export default nextConfig;
