import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Uncomment to produce a fully static site in /out (for cPanel / any static host):
  // output: "export",
};

export default nextConfig;
