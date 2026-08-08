import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prisma must not be bundled into the server runtime — it loads a native
  // query engine at run time.
  serverExternalPackages: ["@prisma/client", "prisma"],
};

export default nextConfig;
