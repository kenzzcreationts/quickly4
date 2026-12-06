import { prisma } from "./db";

const LIMITS: Record<string, number> = { code: 20, learn: 30, video: 3, image: 5 };

export async function checkQuota(userId: string, type: keyof typeof LIMITS) {
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const used = await prisma.generation.count({ where: { userId, type, createdAt: { gte: start } } });
  return { used, limit: LIMITS[type], remaining: Math.max(0, LIMITS[type] - used) };
}

export const QUOTA_EXHAUSTED = "Kuota harian BASIC (FREE) telah habis. Coba lagi besok.";
