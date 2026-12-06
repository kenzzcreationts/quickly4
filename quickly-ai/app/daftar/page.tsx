"use client";
import { useState } from "react";
import PixelButton from "@/components/PixelButton";

export default function Daftar() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "", acceptTerms: false });
  const [error, setError] = useState(""); const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setError("");
    if (form.password !== form.confirmPassword) return setError("Konfirmasi password tidak cocok.");
    const res = await fetch("/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, acceptTerms: true }) });
    const data = await res.json();
    if (!res.ok) return setError(data.error);
    setDone(true);
  };

  return (
    <main className="grid min-h-screen place-items-center px-5">
      <form onSubmit={submit} className="card-glow fade-in w-full max-w-md rounded-lg p-7">
        <h1 className="font-pixel text-xs text-fuchsia-400">DAFTAR</h1>
        {done ? <p className="mt-5 text-sm text-cyan-300">Pendaftaran berhasil. Buka email Anda untuk verifikasi akun.</p> : (
          <>
            <input required placeholder="Nama" onChange={e => setForm({ ...form, name: e.target.value })} className="mt-5 w-full rounded bg-black/70 p-3 text-sm" />
            <input required type="email" placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} className="mt-3 w-full rounded bg-black/70 p-3 text-sm" />
            <input required type="password" minLength={8} placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} className="mt-3 w-full rounded bg-black/70 p-3 text-sm" />
            <input required type="password" placeholder="Konfirmasi password" onChange={e => setForm({ ...form, confirmPassword: e.target.value })} className="mt-3 w-full rounded bg-black/70 p-3 text-sm" />
            <label className="mt-4 flex items-center gap-2 text-xs text-slate-300">
              <input type="checkbox" required onChange={e => setForm({ ...form, acceptTerms: e.target.checked })} />
              Saya menyetujui Syarat Layanan dan Kebijakan Privasi.
            </label>
            {error && <p className="mt-3 text-xs text-red-400">{error}</p>}
            <button className="pixel-btn mt-5 w-full px-4 py-3 text-[10px] text-fuchsia-300">Daftar</button>
          </>
        )}
        <div className="mt-4 text-center text-xs text-slate-400"><a href="/masuk" className="hover:text-cyan-300">Sudah punya akun? Masuk</a></div>
      </form>
    </main>
  );
}
