// import { PrismaClient } from "@prisma/client";

// const g = globalThis as unknown as { prisma?: PrismaClient };
// export const prisma = g.prisma ?? new PrismaClient();
// if (process.env.NODE_ENV !== 'production') g.prisma = prisma;
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}