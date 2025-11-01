import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Initialize Prisma Client
const prisma = new PrismaClient();

// Function to test the connection
const testConnection = async () => {
  try {
    await prisma.$connect();
    console.log('Connected to PostgreSQL database with Prisma successfully!');
  } catch (error) {
    console.error('Error connecting to PostgreSQL with Prisma:', error.message);
  }
};

// Function to ensure database schema is up to date
const ensureSchema = async () => {
  try {
    // The Prisma schema will be applied when you run `prisma db push` or `prisma migrate`
    console.log('Prisma schema is ready. Make sure to run `npx prisma db push` to sync schema with database.');
  } catch (error) {
    console.error('Error ensuring schema:', error.message);
  }
};

// Export the prisma client and helper functions
export {
  prisma,
  testConnection,
  ensureSchema,
};