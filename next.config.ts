import type { NextConfig } from "next";
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: process.env.IMAGE_SERVICE !== "external" },
  devIndicators: false,
};
export default config;
