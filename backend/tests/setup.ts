// Test setup file
// This file runs before each test file

// TODO: Set up test database connection or mock Prisma
// TODO: Configure test environment variables
// TODO: Add global test utilities

// Increase timeout for database operations
jest.setTimeout(10000);

// Mock console.log to reduce noise in tests (optional)
// global.console = {
//   ...console,
//   log: jest.fn(),
//   info: jest.fn(),
//   warn: jest.fn(),
// };

// Set test environment variables
process.env.NODE_ENV = 'test';
process.env.FRONTEND_URL = 'http://localhost:3000';

// TODO: Mock Prisma client for unit tests
// jest.mock('../src/prismaClient', () => ({
//   prisma: {
//     product: {
//       findMany: jest.fn(),
//       create: jest.fn(),
//       findUnique: jest.fn(),
//     },
//     $disconnect: jest.fn(),
//   },
// }));
