import { dirname } from "node:path"
import { fileURLToPath } from "node:url"

const projectRoot = dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: projectRoot,
    resolveAlias: {
      tailwindcss: "./node_modules/tailwindcss",
      "@tailwindcss/postcss": "./node_modules/@tailwindcss/postcss",
    },
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "5dunleashed.com" }],
        destination: "https://www.awakenedwaywellness.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.5dunleashed.com" }],
        destination: "https://www.awakenedwaywellness.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "ivythehypnotist.com" }],
        destination: "https://www.awakenedwaywellness.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ivythehypnotist.com" }],
        destination: "https://www.awakenedwaywellness.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "openroadwellness.org" }],
        destination: "https://www.awakenedwaywellness.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.openroadwellness.org" }],
        destination: "https://www.awakenedwaywellness.com/:path*",
        permanent: true,
      },
      { source: "/chair-yoga", destination: "/", permanent: true },
      { source: "/chair-dance-and-yoga", destination: "/", permanent: true },
      { source: "/chair-yoga-and-dance", destination: "/", permanent: true },
      { source: "/gentle-movement", destination: "/", permanent: true },
      { source: "/senior-living-wellness", destination: "/", permanent: true },
      { source: "/sound-bath", destination: "/", permanent: false },
    ]
  },
}

export default nextConfig
