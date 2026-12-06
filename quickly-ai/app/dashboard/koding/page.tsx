"use client";
import { useState } from "react";

const samples: Record<string, string> = {
  html: `<!doctype html>\n<html>\n<body style="background:#07030f;color:#22d3ee;font-family:monospace">\n  <h1>Halo Quickly AI</h1>\n</body>\n</html>`,
  javascript: `console.log("Halo Quickly AI");`,
  react: `export default function App(){return <h1 style={{color:"#22d3ee"}}>Halo Quickly AI</h1>}`,
  python: `print("Halo Quickly AI")`
};

export default function KodingPage() {
  const [code, setCode] = useState(samples.html);
  const [language, setLanguage] = useState("html");
  const [chat, setChat] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const [projectId, setProjectId] = useState<string>();

  const run = () => {
    if (/<script[^>]*src=/i.test(code) && /http/i.test(code)) {
      setLog(["Kode ini tidak dapat dijalankan karena melanggar kebijakan keamanan Quickly AI."]);
      return;
    }
    setLog(["Preview diperbarui."]);
  };

  const send = async (action: string) => {
    const res = await fetch("/api/ai/code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId, language, instruction: `${action}: ${chat || "perbaiki kode"}`, currentCode: code })
    });
    const data = await res.json();
    if (!res.ok) return setLog([data.error ?? "Terjadi kesalahan."]);
    setCode(data.code); setProjectId(data.projectId); setLog(["AI memperbarui kode.", "Preview diperbarui."]);
  };

  const previewDoc = language === "html" ? code : `<pre>${code.replace(/[<>]/g, c => c === "<" ? "&lt;" : "&gt;")}</pre>`;

  return (
    <section className="fade-in">
      <h1 className="font-pixel text-sm text-cyan-300">KODING & CANVAS</h1>
      <div className="mt-5 flex flex-wrap gap-2">
        {["html", "javascript", "python", "react"].map(l => (
          <button key={l} onClick={() => { setLanguage(l); setCode(samples[l]); }} className={`pixel-btn px-3 py-2 text-[10px] ${language === l ? "text-fuchsia-300" : "text-cyan-300"}`}>{l.toUpperCase()}</button>
        ))}
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="card-glow rounded-lg p-3">
          <textarea value={code} onChange={e => setCode(e.target.value)} rows={16} className="h-80 w-full resize-none rounded bg-black/70 p-3 font-mono text-xs text-cyan-200 outline-none" />
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={() => send("Generate")} className="pixel-btn px-3 py-2 text-[10px] text-cyan-300">Generate</button>
            <button onClick={() => send("Explain")} className="pixel-btn px-3 py-2 text-[10px] text-cyan-300">Explain</button>
            <button onClick={() => send("Fix Bug")} className="pixel-btn px-3 py-2 text-[10px] text-cyan-300">Fix Bug</button>
            <button onClick={() => send("Optimize")} className="pixel-btn px-3 py-2 text-[10px] text-cyan-300">Optimize</button>
            <button onClick={() => navigator.clipboard.writeText(code)} className="pixel-btn px-3 py-2 text-[10px] text-fuchsia-300">Copy</button>
          </div>
        </div>
        <div className="card-glow rounded-lg p-3">
          <iframe title="Quickly Canvas Preview" sandbox="allow-scripts" srcDoc={previewDoc} className="h-80 w-full rounded border border-cyan-500/30 bg-white" />
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={run} className="pixel-btn px-3 py-2 text-[10px] text-cyan-300">Jalankan</button>
            <button onClick={run} className="pixel-btn px-3 py-2 text-[10px] text-cyan-300">Refresh Preview</button>
            <button onClick={() => document.documentElement.requestFullscreen?.()} className="pixel-btn px-3 py-2 text-[10px] text-cyan-300">Fullscreen</button>
            <a download="quickly-canvas.txt" href={`data:text/plain;charset=utf-8,${encodeURIComponent(code)}`} className="pixel-btn px-3 py-2 text-[10px] text-fuchsia-300">Download</a>
          </div>
          <div className="mt-3 h-24 overflow-auto rounded bg-black/80 p-3 font-mono text-[11px] text-red-300">
            {log.map((l, i) => <p key={i}>{l}</p>)}
          </div>
        </div>
      </div>
      <div className="card-glow mt-5 rounded-lg p-4">
        <input value={chat} onChange={e => setChat(e.target.value)} placeholder="Contoh: Buat tombolnya neon" className="w-full rounded bg-black/70 px-3 py-2 text-sm outline-none" />
      </div>
    </section>
  );
}
