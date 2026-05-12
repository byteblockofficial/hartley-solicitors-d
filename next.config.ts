import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/hartley-solicitors-d",
  images: { unoptimized: true },
};

export default nextConfig;
