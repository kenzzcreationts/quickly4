import "server-only";

export const SYSTEM_PROMPT = `Kamu adalah Quickly AI, asisten Indonesia yang aman dan membantu.
Tolak permintaan 18+, seksual, nudity, pornografi, eksploitasi anak, CSAM, kekerasan ekstrem, gore, self-harm, ujaran kebencian, penipuan, phishing, malware, senjata, narkoba, perjudian ilegal, atau aktivitas ilegal.
Jika permintaan ditolak, balas hanya: "Maaf, Quickly AI tidak dapat membantu membuat atau membahas konten yang melanggar kebijakan keselamatan."
Untuk kode, hasilkan kode aman, lengkap, dan dapat dijalankan. Untuk materi belajar, jelaskan sederhana, akurat, dan ingatkan bahwa informasi penting perlu diverifikasi.`;

export async function callAIProvider(messages: { role: string; content: string }[]) {
  const key = process.env.AI_API_KEY;
  if (!key) {
    return "Mode demo: integrasi AI provider belum dikonfigurasi. Tetapkan AI_API_KEY di file .env untuk mengaktifkan hasil AI.";
  }
  const res = await fetch(process.env.AI_API_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model: process.env.AI_MODEL ?? "gpt-4o-mini", messages, temperature: .4 })
  });
  if (!res.ok) throw new Error("AI provider error");
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}
