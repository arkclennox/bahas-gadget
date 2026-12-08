import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

/** Errors that mean the connection dropped, not that the query was wrong. */
const RETRYABLE_CODES = new Set(['P1001', 'P1002', 'P1017', 'P2024'])

function isConnectionError(err: unknown): boolean {
  const e = err as { code?: string; message?: string } | null
  if (e?.code && RETRYABLE_CODES.has(e.code)) return true
  return /Can't reach database server|Connection terminated|ECONNRESET|ETIMEDOUT|Closed/i.test(e?.message ?? '')
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

function createPrismaClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL
  if (!connectionString) {
    if (process.env.STATIC_EXPORT === '1') {
      throw new Error('DATABASE_URL is required for the static build (set it in .env.local).')
    }
    // During build time without DB, return a client that will fail gracefully
    const adapter = new PrismaPg({ connectionString: 'postgresql://localhost/placeholder' })
    return new PrismaClient({ adapter, log: ['error'] })
  }
  const adapter = new PrismaPg({ connectionString })
  const base = new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  })
  // The static build runs many queries in a row through the Supabase pooler; a
  // short drop shouldn't fail the whole export. Back off and retry (2s … 30s).
  if (process.env.STATIC_EXPORT !== '1') return base
  return base.$extends({
    query: {
      async $allOperations({ args, query }) {
        for (let attempt = 0; ; attempt++) {
          try {
            return await query(args)
          } catch (err) {
            if (attempt >= 5 || !isConnectionError(err)) throw err
            await sleep(Math.min(2000 * 2 ** attempt, 30000))
          }
        }
      },
    },
  }) as unknown as PrismaClient
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
