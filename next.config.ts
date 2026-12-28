import type { NextConfig } from "next";

// "export" turns the site into plain files in a folder called "out".
// Those files can go on Netlify or on ordinary hosting.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // makes scalar.ng/services work on ordinary hosting
  images: { unoptimized: true },
};

export default nextConfig;
