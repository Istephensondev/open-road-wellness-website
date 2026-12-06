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
      { source: "/chair-yoga", destination: "/", permanent: true },
      { source: "/gentle-movement", destination: "/", permanent: true },
      { source: "/senior-living-wellness", destination: "/", permanent: true },
      { source: "/sound-bath", destination: "/", permanent: false },
    ]
  },
}

export default nextConfig
