import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // ❌ Dù có lỗi TypeScript vẫn cho phép build
    ignoreBuildErrors: true,
  },
  eslint: {
    // ❌ Dù có lỗi ESLint vẫn cho phép build
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
