import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["@google-cloud/firestore"],
  allowedDevOrigins: ["192.168.56.1"],
};

export default nextConfig;
