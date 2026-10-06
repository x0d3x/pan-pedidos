import { PrismaClient } from '@prisma/client'
import { PrismaD1 } from '@prisma/adapter-d1'

declare global {
  var prismaGlobal: PrismaClient | undefined
}

// Local dev singleton using SQLite file
function getDevPrisma(): PrismaClient {
  if (!globalThis.prismaGlobal) {
    globalThis.prismaGlobal = new PrismaClient()
  }
  return globalThis.prismaGlobal
}

// Returns a Prisma client. In production (Cloudflare), pass the D1 binding.
// In dev, uses the local SQLite file automatically.
export function getPrisma(d1?: any): PrismaClient {
  if (d1) {
    const adapter = new PrismaD1(d1)
    return new PrismaClient({ adapter } as any)
  }
  return getDevPrisma()
}

// Default export for simple local dev usage (Server Components, etc.)
const prisma = getDevPrisma()
export default prisma
