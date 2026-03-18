import { PrismaClient } from "@/generated/prisma";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

// 1. Exportação Nomeada (Para usar COM chaves: import { prisma })
export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// 2. Exportação Padrão (Para usar SEM chaves, salvando a vida do auth/user.ts)
export default prisma;