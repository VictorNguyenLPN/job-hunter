import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [
      {
        source: "/help/:path*",
        destination: "/settings/help/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
