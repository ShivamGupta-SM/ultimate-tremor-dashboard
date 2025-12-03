import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  redirects: async () => {
    return [
      {
        source: "/",
        destination: "/quotes/overview",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
