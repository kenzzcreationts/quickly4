import { cookies } from "next/headers";
import { getSessionUser } from "@/lib/auth";

export default async function Pengaturan() {
  const user = (await getSessionUser(cookies().get("quickly_session")?.value))!;
  return (
    <section className="fade-in">
      <h1 className="font-pixel text-sm text-cyan-300">PENGATURAN</h1>
      <div className="card-glow mt-5 rounded-lg p-5 text-sm">
        <p>Nama: {user.name}</p>
        <p>Email: {user.email}</p>
        <p>Status: {user.emailVerified ? "Terverifikasi" : "Belum terverifikasi"}</p>
        <p>Paket: BASIC (FREE)</p>
      </div>
    </section>
  );
}
