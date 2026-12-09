// Builds the public site as static files in ./out.
// Admin pages, API routes and the proxy need a server, so they are moved
// aside for the build and always put back afterwards.
import { execSync } from 'node:child_process'
import { existsSync, mkdirSync, renameSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'

const STASH = '.static-stash'
const SERVER_ONLY = ['src/app/admin', 'src/app/api', 'src/proxy.ts']

function restore() {
  for (const p of SERVER_ONLY) {
    const stashed = join(STASH, p)
    if (existsSync(stashed) && !existsSync(p)) renameSync(stashed, p)
  }
  rmSync(STASH, { recursive: true, force: true })
}

// A previous run that was killed may have left files stashed.
restore()

try {
  for (const p of SERVER_ONLY) {
    if (!existsSync(p)) continue
    const target = join(STASH, p)
    mkdirSync(dirname(target), { recursive: true })
    renameSync(p, target)
  }
  rmSync('out', { recursive: true, force: true })
  // Cached data from an earlier build would publish stale content. Keep the
  // rest of .next/cache (downloaded Google Fonts, compiler cache).
  rmSync('.next/cache/fetch-cache', { recursive: true, force: true })
  execSync('npx next build', {
    stdio: 'inherit',
    env: { ...process.env, STATIC_EXPORT: '1', NEXT_TELEMETRY_DISABLED: '1' },
  })
} finally {
  restore()
}
