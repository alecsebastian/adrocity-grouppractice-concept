import type { NextConfig } from "next";

// Static export for Netlify. Images go through a custom loader that maps
// each requested width to a pre-generated AVIF or WebP file (see scripts/images.mjs).
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  agentRules: false,
  devIndicators: false,
  experimental: { agentUpgrade: false },
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [640, 960, 1280, 1920, 2560, 3840],
    imageSizes: [160, 320, 480],
    qualities: [80],
  },
};

export default config;
