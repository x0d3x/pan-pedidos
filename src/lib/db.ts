import { getPrisma } from './prisma'
import type { PrismaClient } from '@prisma/client'

// Gets Prisma with D1 binding in Cloudflare, or local SQLite in dev
export async function getDb(): Promise<PrismaClient> {
  if (process.env.NODE_ENV === 'production') {
    try {
      // Dynamic import to avoid errors in local dev where this module doesn't exist
      const { getCloudflareContext } = await import('@opennextjs/cloudflare')
      const ctx = await getCloudflareContext({ async: true })
      const d1 = (ctx.env as any).DB
      if (d1) return getPrisma(d1)
    } catch {
      // Fallback if context not available
    }
  }
  return getPrisma()
}
