"use client";
import { useState } from "react";

export default function FotoPage() {
  const [form, setForm] = useState({ prompt: "", style: "pixel art neon", aspectRatio: "1:1", count: 1 });
  const [result, setResult] = useState<any>(null);

  const submit = async () => {
    const res = await fetch("/api/ai/media?kind=image", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const data = await res.json(); setResult(res.ok ? data.result : { error: data.error });
  };

  return (
    <section className="fade-in">
      <h1 className="font-pixel text-sm text-cyan-300">BUAT FOTO</h1>
      <div className="card-glow mt-5 space-y-3 rounded-lg p-5">
        <textarea placeholder="Deskripsi gambar" rows={4} onChange={e => setForm({ ...form, prompt: e.target.value })} className="w-full rounded bg-black/70 p-3 text-sm" />
        <input placeholder="Gaya: pixel art, neon, 3D, realistis" onChange={e => setForm({ ...form, style: e.target.value })} className="w-full rounded bg-black/70 p-2 text-sm" />
        <div className="flex gap-3">
          <select onChange={e => setForm({ ...form, aspectRatio: e.target.value })} className="rounded bg-black/70 p-2 text-sm"><option>1:1</option><option>16:9</option><option>9:16</option></select>
          <input type="number" min={1} max={2} value={form.count} onChange={e => setForm({ ...form, count: +e.target.value })} className="w-20 rounded bg-black/70 p-2 text-sm" />
        </div>
        <button onClick={submit} className="pixel-btn px-4 py-2 text-[10px] text-cyan-300">Generate</button>
      </div>
      {result && <pre className="card-glow mt-5 overflow-auto rounded-lg p-4 text-xs">{JSON.stringify(result, null, 2)}</pre>}
    </section>
  );
}
