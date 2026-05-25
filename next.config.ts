import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",        // static HTML export — Cloudflare Pages serves static files
  trailingSlash: true,     // index.html per route — required for static hosting
  images: {
    unoptimized: true,     // next/image optimisation requires a server; disable for static
  },
};

export default nextConfig;
