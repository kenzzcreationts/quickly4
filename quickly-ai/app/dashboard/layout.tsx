import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { cookies } from "next/headers";

const menu = [
  ["Koding & Canvas", "/dashboard/koding"],
  ["Belajar", "/dashboard/belajar"],
  ["Buat Video", "/dashboard/video"],
  ["Buat Foto", "/dashboard/foto"],
  ["Riwayat", "/dashboard/riwayat"],
  ["Pengaturan", "/dashboard/pengaturan"]
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser(cookies().get("quickly_session")?.value);
  if (!user) redirect("/masuk");
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 border-r border-cyan-500/20 bg-black/50 p-5 md:block">
        <h2 className="font-pixel text-[11px] text-cyan-300 neon-text">QUICKLY AI</h2>
        <nav className="mt-8 space-y-2">
          {menu.map(([label, href]) => (
            <Link key={href} href={href} className="block rounded border border-transparent px-3 py-2 text-sm hover:border-cyan-400/50 hover:text-cyan-300">{label}</Link>
          ))}
          <form action="/api/auth/logout" method="post">
            <button className="mt-4 w-full rounded border border-fuchsia-500/50 px-3 py-2 text-left text-sm text-fuchsia-300 hover:bg-fuchsia-500/10">Keluar</button>
          </form>
        </nav>
      </aside>
      <main className="flex-1 p-5 sm:p-8">{children}</main>
    </div>
  );
}
