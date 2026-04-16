import './env';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { PrismaClient } = require('../../generated/prisma/client') as typeof import('../../generated/prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg') as typeof import('@prisma/adapter-pg');

// Reuse a single Prisma client instance during development hot reloads.
type PrismaClientType = import('../../generated/prisma/client').PrismaClient;

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClientType };

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== 'production') {
	globalForPrisma.prisma = prisma;
}

export default prisma;
