import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { loginSchema } from "@/lib/validation";
import { createSession, sessionCookie } from "@/lib/auth";
import { rateLimit } from "@/lib/rateLimit";
import { prisma as db } from "@/lib/db";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  const limit = rateLimit(`login:${ip}`, 8, 60_000);
  if (!limit.allowed) {
    await db.securityLog.create({ data: { event: "LOGIN_RATE_LIMIT", ip, detail: "Too many attempts" } });
    return NextResponse.json({ error: "Terlalu banyak percobaan masuk. Coba lagi nanti." }, { status: 429 });
  }
  const parsed = loginSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Email atau password tidak valid." }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  const valid = user && await bcrypt.compare(parsed.data.password, user.passwordHash);
  if (!valid || !user) {
    await db.securityLog.create({ data: { event: "LOGIN_FAILED", ip, detail: "Invalid credentials" } });
    return NextResponse.json({ error: "Email atau password tidak valid." }, { status: 401 });
  }
  if (!user.emailVerified) return NextResponse.json({ error: "Verifikasi email Anda terlebih dahulu." }, { status: 403 });

  const { token, expiresAt } = await createSession(user.id);
  const res = NextResponse.json({ message: "Masuk berhasil", redirect: "/dashboard" });
  const cookie = sessionCookie(token, expiresAt);
  res.cookies.set(cookie.name, cookie.value, cookie);
  return res;
}
