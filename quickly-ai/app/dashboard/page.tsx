import { prisma } from "@/lib/db";
import { cookies } from "next/headers";
import { getSessionUser } from "@/lib/auth";
import { checkQuota } from "@/lib/quota";

export default async function Dashboard() {
  const user = (await getSessionUser(cookies().get("quickly_session")?.value))!;
  const quotas = await Promise.all(["code", "learn", "video", "image"].map(async t => ({ t, ...await checkQuota(user.id, t as any) })));
  const history = await prisma.generation.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 8 });
  return (
    <section className="fade-in">
      <h1 className="font-pixel text-sm text-cyan-300">DASHBOARD</h1>
      <p className="mt-3 text-sm text-slate-300">Status akun: {user.emailVerified ? "Terverifikasi" : "Belum terverifikasi"} • Paket BASIC (FREE)</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quotas.map(q => (
          <article key={q.t} className="card-glow rounded-lg p-4">
            <h3 className="font-pixel text-[10px] uppercase text-fuchsia-400">{q.t}</h3>
            <p className="mt-3 text-2xl font-bold text-cyan-300">{q.remaining}/{q.limit}</p>
            <p className="text-xs text-slate-400">sisa kuota hari ini</p>
          </article>
        ))}
      </div>
      <h2 className="mt-10 font-pixel text-[11px] text-fuchsia-400">RIWAYAT TERBARU</h2>
      <div className="mt-4 space-y-3">
        {history.length === 0 && <p className="text-sm text-slate-400">Belum ada hasil AI.</p>}
        {history.map(h => (
          <div key={h.id} className="card-glow rounded p-4 text-sm">
            <span className="text-cyan-300">[{h.type}]</span> {h.prompt.slice(0, 100)}
          </div>
        ))}
      </div>
    </section>
  );
}
