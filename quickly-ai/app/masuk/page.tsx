"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import PixelButton from "@/components/PixelButton";

export default function Masuk() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState("");
  const router = useRouter();
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setError("");
    const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    const data = await res.json();
    if (!res.ok) return setError(data.error);
    router.push(data.redirect);
  };
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <form onSubmit={submit} className="card-glow fade-in w-full max-w-md rounded-lg p-7">
        <h1 className="font-pixel text-xs text-cyan-300">MASUK</h1>
        <input value={email} onChange={e => setEmail(e.target.value)} type="email" required placeholder="Email" className="mt-5 w-full rounded bg-black/70 p-3 text-sm" />
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" required placeholder="Password" className="mt-3 w-full rounded bg-black/70 p-3 text-sm" />
        {error && <p className="mt-3 text-xs text-red-400">{error}</p>}
        <button className="pixel-btn mt-5 w-full px-4 py-3 text-[10px] text-cyan-300">Masuk</button>
        <div className="mt-4 flex justify-between text-xs text-slate-400">
          <a href="/lupa-password" className="hover:text-cyan-300">Lupa password?</a>
          <a href="/daftar" className="hover:text-fuchsia-300">Daftar</a>
        </div>
      </form>
    </main>
  );
}
