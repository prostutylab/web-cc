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
  // Send title, description and robots tags in the HTML <head> for every visitor.
  // By default Next streams them into the page body for normal browsers, which
  // search engines, link previews and Lighthouse then do not see in the head
  // (it affected pages that load data first, such as /jobs/[id]).
  htmlLimitedBots: /.*/,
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
