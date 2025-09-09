import { PrismaClient } from '@prisma/client';

// Extend global type to include prisma for development hot reloads
declare global {
  var __prisma: PrismaClient | undefined;
}

// Create singleton PrismaClient instance
const createPrismaClient = (): PrismaClient => {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    errorFormat: 'pretty',
  });
};

// Use global instance in development to prevent multiple connections during hot reloads
let prisma: PrismaClient;

if (process.env.NODE_ENV === 'development') {
  if (!global.__prisma) {
    global.__prisma = createPrismaClient();
  }
  prisma = global.__prisma;
} else {
  prisma = createPrismaClient();
}

// Ensure proper cleanup on process termination
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

// Export singleton instance
export { prisma };
export default prisma;
