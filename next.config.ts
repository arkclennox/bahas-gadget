import type { NextConfig } from 'next'
import { execSync } from 'node:child_process'

// `npm run build:static` sets STATIC_EXPORT=1 to produce a plain static site in
// ./out for Cloudflare. Admin and API routes only run locally (`npm run dev`).
const isStaticExport = process.env.STATIC_EXPORT === '1'

/** Same build ID for every build of one commit, so content-only redeploys upload only changed files. */
function stableBuildId() {
  try {
    return execSync('git rev-parse --short HEAD').toString().trim()
  } catch {
    return 'static'
  }
}

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? { output: 'export', generateBuildId: stableBuildId, staticPageGenerationTimeout: 300 }
    : {}),
  images: {
    // Static hosting has no image optimizer; images load straight from their source.
    ...(isStaticExport ? { unoptimized: true } : {}),
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: '*.gsmarena.com' },
      { protocol: 'https', hostname: '*.phonebunch.com' },
    ],
  },
  poweredByHeader: false,
}

export default nextConfig
