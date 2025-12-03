import withSerwistInit from "@serwist/next"
import type { NextConfig } from "next"

const withSerwist = withSerwistInit({
  swSrc: "src/lib/sw.ts",
  swDest: "public/sw.js",
  // Disable in dev mode since Serwist doesn't support Turbopack yet
  disable: process.env.NODE_ENV !== "production",
})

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

export default withSerwist(nextConfig)
