import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { registerSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rateLimit";
import { isBlocked, SAFE_BLOCK_MESSAGE } from "@/lib/moderation";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!rateLimit(`register:${ip}`, 5, 60_000).allowed) {
    return NextResponse.json({ error: "Terlalu banyak percobaan. Coba lagi nanti." }, { status: 429 });
  }
  const body = await req.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Data pendaftaran tidak valid." }, { status: 400 });
  const { name, email, password } = parsed.data;
  if (isBlocked(`${name} ${email}`)) return NextResponse.json({ error: SAFE_BLOCK_MESSAGE }, { status: 400 });

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return NextResponse.json({ error: "Pendaftaran tidak dapat diproses." }, { status: 409 });

  const verifyToken = randomBytes(24).toString("hex");
  const user = await prisma.user.create({
    data: { name, email, passwordHash: await bcrypt.hash(password, 12), verifyToken }
  });
  // Kirim email verifikasi melalui SMTP di produksi. Jangan tampilkan token di respons.
  console.info(`Verification email queued for user ${user.id}`);
  return NextResponse.json({ message: "Pendaftaran berhasil. Verifikasi email Anda sebelum masuk." }, { status: 201 });
}
