import { createRequire } from 'module';
import { bcryptPass } from '../app/libs/encryption';
import '../app/config/env';

const require = createRequire(import.meta.url);
const { PrismaClient } = require('../generated/prisma/client') as typeof import('../generated/prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg') as typeof import('@prisma/adapter-pg');

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });

const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcryptPass('Admin@123');

  await prisma.user.upsert({
    where: {
      email: 'Admin@gmail.com',
    },
    update: {
      firstName: 'Admin',
      lastName: null,
      role: 'ADMIN',
      password: hashedPassword,
    },
    create: {
      email: 'Admin@gmail.com',
      firstName: 'Admin',
      lastName: null,
      role: 'ADMIN',
      password: hashedPassword,
    },
  });

  console.log('Admin user seeded successfully');
}

main()
  .catch((error) => {
    console.error('Admin seed failed');
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
