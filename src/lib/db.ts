import { PrismaClient } from "@prisma/client";

// Next.js reloads modules on every edit in development; without this cache each
// reload would open another pool of SQLite connections.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
