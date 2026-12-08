import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  htmlLimitedBots: /.*/,
  experimental: {
    // Next.js 16.5+ App Router + React 19.3 enable <ViewTransition> and <Link transitionTypes>
    // natively without the removed experimental.viewTransition config flag.
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
