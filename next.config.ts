import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@heroui/react",
    "@heroui/theme",
    "@nextui-org/react",
    "@nextui-org/theme",
  ],
};

export default nextConfig;
