import { prisma } from "@/lib/db";
import { cookies } from "next/headers";
import { getSessionUser } from "@/lib/auth";

export default async function Riwayat() {
  const user = (await getSessionUser(cookies().get("quickly_session")?.value))!;
  const items = await prisma.generation.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 50 });
  return (
    <section className="fade-in">
      <h1 className="font-pixel text-sm text-cyan-300">RIWAYAT</h1>
      <div className="mt-5 space-y-3">
        {items.map(i => <div key={i.id} className="card-glow rounded p-4 text-sm"><b className="text-fuchsia-400">{i.type}</b> — {i.prompt.slice(0, 120)}</div>)}
        {!items.length && <p className="text-sm text-slate-400">Belum ada riwayat.</p>}
      </div>
    </section>
  );
}
