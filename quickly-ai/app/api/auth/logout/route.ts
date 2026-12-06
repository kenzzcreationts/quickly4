import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  const token = req.cookies.get("quickly_session")?.value;
  if (token) {
    const { createHash } = await import("crypto");
    const tokenHash = createHash("sha256").update(token).digest("hex");
    await prisma.session.deleteMany({ where: { tokenHash } });
  }
  const res = NextResponse.json({ message: "Keluar berhasil" });
  res.cookies.set("quickly_session", "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
