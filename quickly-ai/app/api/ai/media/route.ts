import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { mediaSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rateLimit";
import { isBlocked, SAFE_BLOCK_MESSAGE } from "@/lib/moderation";
import { checkQuota, QUOTA_EXHAUSTED } from "@/lib/quota";

export async function POST(req: NextRequest) {
  const user = await getSessionUser(req.cookies.get("quickly_session")?.value);
  if (!user) return NextResponse.json({ error: "Masuk terlebih dahulu." }, { status: 401 });

  const kind = new URL(req.url).searchParams.get("kind") === "video" ? "video" : "image";
  const quota = await checkQuota(user.id, kind);
  if (quota.remaining <= 0) return NextResponse.json({ error: QUOTA_EXHAUSTED }, { status: 429 });
  if (!rateLimit(`media:${user.id}`, 10, 60_000).allowed) return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });

  const parsed = mediaSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  const { prompt, style, aspectRatio, duration, text, count } = parsed.data;
  if (isBlocked(`${prompt} ${style} ${text ?? ""}`)) return NextResponse.json({ error: SAFE_BLOCK_MESSAGE }, { status: 400 });

  // Integrasi provider media berjalan di server; kredensial tidak pernah dikirim ke browser.
  const result = {
    status: "QUEUED",
    kind,
    prompt,
    style,
    aspectRatio,
    duration: kind === "video" ? duration ?? 10 : undefined,
    count: kind === "image" ? count : 1,
    watermark: "Made with Quickly AI",
    provider: "GANTI_DENGAN_PROVIDER_MEDIA"
  };
  await prisma.generation.create({ data: { userId: user.id, type: kind, prompt, result: JSON.stringify(result) } });
  return NextResponse.json({ result, quota: await checkQuota(user.id, kind) });
}
