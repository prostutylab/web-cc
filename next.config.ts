import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // /styleguide is a developer reference page. In production it is rewritten to
  // a path that does not exist, so visitors and search engines get a real 404.
  // (A notFound() call inside the page is not enough: the page is prerendered
  // and answers 200, and the root loading.tsx streams responses.)
  async rewrites() {
    if (process.env.NODE_ENV !== "production") return [];
    // beforeFiles: a plain rewrite is skipped because /styleguide is a real page.
    return {
      beforeFiles: [{ source: "/styleguide", destination: "/__not-found__" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
