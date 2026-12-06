"use client";
import { useState } from "react";

export default function BelajarPage() {
  const [level, setLevel] = useState("UMUM");
  const [task, setTask] = useState("explain");
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setResult("");
    const res = await fetch("/api/ai/learn", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ level, task, topic }) });
    const data = await res.json(); setLoading(false);
    setResult(res.ok ? data.result : data.error);
  };

  return (
    <section className="fade-in">
      <h1 className="font-pixel text-sm text-cyan-300">BELAJAR</h1>
      <div className="card-glow mt-5 space-y-4 rounded-lg p-5">
        <select value={level} onChange={e => setLevel(e.target.value)} className="w-full rounded bg-black/70 p-2 text-sm">
          {["SD", "SMP", "SMA", "MAHASISWA", "UMUM"].map(x => <option key={x}>{x}</option>)}
        </select>
        <select value={task} onChange={e => setTask(e.target.value)} className="w-full rounded bg-black/70 p-2 text-sm">
          <option value="explain">Jelaskan materi</option>
          <option value="summary">Buat rangkuman</option>
          <option value="quiz">Buat soal latihan</option>
          <option value="check">Koreksi jawaban</option>
          <option value="plan">Buat rencana belajar</option>
        </select>
        <textarea value={topic} onChange={e => setTopic(e.target.value)} rows={4} placeholder="Tulis materi atau pertanyaan" className="w-full rounded bg-black/70 p-3 text-sm" />
        <button onClick={submit} disabled={loading} className="pixel-btn px-4 py-2 text-[10px] text-cyan-300">{loading ? "Memproses..." : "Kirim"}</button>
      </div>
      {result && <div className="card-glow mt-5 whitespace-pre-wrap rounded-lg p-5 text-sm">{result}</div>}
    </section>
  );
}
