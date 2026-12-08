import { PrismaClient } from '@prisma/client';

// satu instance untuk seluruh aplikasi; DATABASE_URL dibaca dari .env
export const prisma = new PrismaClient();
