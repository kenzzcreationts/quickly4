import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { codeSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rateLimit";
import { isBlocked, SAFE_BLOCK_MESSAGE, CODE_BLOCK_MESSAGE } from "@/lib/moderation";
import { callAIProvider, SYSTEM_PROMPT } from "@/lib/ai";
import { checkQuota, QUOTA_EXHAUSTED } from "@/lib/quota";

export async function POST(req: NextRequest) {
  const user = await getSessionUser(req.cookies.get("quickly_session")?.value);
  if (!user) return NextResponse.json({ error: "Masuk terlebih dahulu." }, { status: 401 });
  const quota = await checkQuota(user.id, "code");
  if (quota.remaining <= 0) return NextResponse.json({ error: QUOTA_EXHAUSTED }, { status: 429 });
  if (!rateLimit(`ai:${user.id}`, 20, 60_000).allowed) return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });

  const parsed = codeSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  const { language, instruction, currentCode, projectId } = parsed.data;
  if (isBlocked(instruction) || isBlocked(currentCode)) return NextResponse.json({ error: SAFE_BLOCK_MESSAGE }, { status: 400 });

  const reply = await callAIProvider([
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: `Bahasa: ${language}. Kode saat ini:\n${currentCode}\n\nPermintaan: ${instruction}` }
  ]);
  if (isBlocked(reply)) return NextResponse.json({ error: SAFE_BLOCK_MESSAGE }, { status: 400 });

  let project = null;
  if (projectId) {
    project = await prisma.project.findFirst({ where: { id: projectId, userId: user.id } });
  }
  if (!project) {
    project = await prisma.project.create({
      data: { userId: user.id, title: instruction.slice(0, 60), language, code: reply }
    });
  } else {
    await prisma.projectVersion.create({ data: { projectId: project.id, code: project.code } });
    project = await prisma.project.update({ where: { id: project.id }, data: { code: reply, language } });
  }
  await prisma.generation.create({ data: { userId: user.id, type: "code", prompt: instruction, result: reply } });
  return NextResponse.json({ code: reply, projectId: project.id, quota: await checkQuota(user.id, "code") });
}
