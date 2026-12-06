"use client";
import { useState } from "react";

export default function VideoPage() {
  const [form, setForm] = useState({ prompt: "", style: "neon pixel", aspectRatio: "16:9", duration: 10, text: "" });
  const [result, setResult] = useState<any>(null);

  const submit = async () => {
    const res = await fetch("/api/ai/media?kind=video", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const data = await res.json(); setResult(res.ok ? data.result : { error: data.error });
  };

  return (
    <section className="fade-in">
      <h1 className="font-pixel text-sm text-cyan-300">BUAT VIDEO</h1>
      <div className="card-glow mt-5 space-y-3 rounded-lg p-5">
        <textarea placeholder="Deskripsi video" rows={4} onChange={e => setForm({ ...form, prompt: e.target.value })} className="w-full rounded bg-black/70 p-3 text-sm" />
        <input placeholder="Gaya visual" onChange={e => setForm({ ...form, style: e.target.value })} className="w-full rounded bg-black/70 p-2 text-sm" />
        <div className="flex gap-3">
          <select onChange={e => setForm({ ...form, aspectRatio: e.target.value })} className="rounded bg-black/70 p-2 text-sm"><option>16:9</option><option>9:16</option><option>1:1</option></select>
          <input type="number" min={5} max={15} value={form.duration} onChange={e => setForm({ ...form, duration: +e.target.value })} className="w-24 rounded bg-black/70 p-2 text-sm" />
        </div>
        <input placeholder="Teks opsional" onChange={e => setForm({ ...form, text: e.target.value })} className="w-full rounded bg-black/70 p-2 text-sm" />
        <button onClick={submit} className="pixel-btn px-4 py-2 text-[10px] text-cyan-300">Generate</button>
      </div>
      {result && <pre className="card-glow mt-5 overflow-auto rounded-lg p-4 text-xs">{JSON.stringify(result, null, 2)}</pre>}
    </section>
  );
}
