import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { learnSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rateLimit";
import { isBlocked, SAFE_BLOCK_MESSAGE } from "@/lib/moderation";
import { callAIProvider, SYSTEM_PROMPT } from "@/lib/ai";
import { checkQuota, QUOTA_EXHAUSTED } from "@/lib/quota";

export async function POST(req: NextRequest) {
  const user = await getSessionUser(req.cookies.get("quickly_session")?.value);
  if (!user) return NextResponse.json({ error: "Masuk terlebih dahulu." }, { status: 401 });
  const quota = await checkQuota(user.id, "learn");
  if (quota.remaining <= 0) return NextResponse.json({ error: QUOTA_EXHAUSTED }, { status: 429 });
  if (!rateLimit(`learn:${user.id}`, 30, 60_000).allowed) return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });

  const parsed = learnSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  const { level, task, topic, answer } = parsed.data;
  if (isBlocked(`${topic} ${answer ?? ""}`)) return NextResponse.json({ error: SAFE_BLOCK_MESSAGE }, { status: 400 });

  const result = await callAIProvider([
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: `Tingkat ${level}. Tugas ${task}. Materi: ${topic}. Jawaban: ${answer ?? "-"}. Gunakan Bahasa Indonesia.` }
  ]);
  await prisma.generation.create({ data: { userId: user.id, type: "learn", prompt: topic, result } });
  return NextResponse.json({ result, quota: await checkQuota(user.id, "learn") });
}
