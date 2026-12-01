import type { NextConfig } from "next";

const projectBasePath = process.env.BOOKSTOP_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: projectBasePath,
  images: { unoptimized: true },
};

export default nextConfig;
