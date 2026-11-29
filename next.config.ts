import path from "node:path";
import type { NextConfig } from "next";
import { customerAppUrl } from "./src/lib/config";

const nextConfig: NextConfig = {
  // a stray package-lock.json in the parent folder would otherwise be picked as the workspace root
  turbopack: { root: path.resolve(__dirname) },
  // keep the old Apache/PHP URLs (e.g. /about.php, /index.php) working
  async redirects() {
    return [
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/:page([a-z0-9-]+)\\.php", destination: "/:page", permanent: true },
      // accounts live in the customer app; temporary so the target can change
      { source: "/sign-in", destination: customerAppUrl("/login"), permanent: false },
      { source: "/sign-up", destination: customerAppUrl("/register"), permanent: false },
    ];
  },
};

export default nextConfig;
