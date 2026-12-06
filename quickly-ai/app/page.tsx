import NeonBackground from "@/components/NeonBackground";
import PixelButton from "@/components/PixelButton";

const features = [
  { t: "Koding & Canvas", d: "Buat, jelaskan, perbaiki, dan pratinjau kode web secara langsung." },
  { t: "Belajar", d: "Tutor AI berbahasa Indonesia untuk SD hingga mahasiswa." },
  { t: "Buat Video", d: "Ubah ide menjadi video pendek dengan gaya visual pilihanmu." },
  { t: "Buat Foto", d: "Buat gambar pixel art, neon, 3D, atau realistis." }
];

export default function Landing() {
  return (
    <main className="relative min-h-screen">
      <NeonBackground />
      <div className="grid-bg absolute inset-0 -z-10" />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <h1 className="font-pixel text-sm text-cyan-300 neon-text sm:text-lg">QUICKLY AI</h1>
        <nav className="flex gap-3">
          <PixelButton href="/masuk">Masuk</PixelButton>
          <PixelButton href="/daftar" variant="magenta">Daftar</PixelButton>
        </nav>
      </header>
      <section className="fade-in mx-auto max-w-4xl px-5 py-16 text-center sm:py-24">
        <h2 className="font-pixel text-2xl leading-relaxed text-fuchsia-400 neon-text sm:text-4xl">QUICKLY AI</h2>
        <p className="mx-auto mt-6 max-w-xl text-slate-300">Belajar, coding, dan berkarya lebih cepat dengan AI.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <PixelButton href="/daftar">Mulai Gratis</PixelButton>
          <PixelButton href="/masuk" variant="magenta">Masuk</PixelButton>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-5 px-5 pb-16 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(f => (
          <article key={f.t} className="card-glow rounded-lg p-5 transition">
            <h3 className="font-pixel text-[11px] text-cyan-300">{f.t}</h3>
            <p className="mt-3 text-sm text-slate-300">{f.d}</p>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-3xl px-5 pb-20 text-center">
        <h3 className="font-pixel text-xs text-fuchsia-400">BASIC (FREE)</h3>
        <p className="mt-4 text-sm text-slate-300">Rp0 selamanya. Kuota harian terbatas untuk Koding & Canvas, Belajar, Video, dan Foto.</p>
        <div className="mt-6"><PixelButton href="/daftar">Daftar Sekarang</PixelButton></div>
      </section>
      <footer className="border-t border-cyan-500/20 px-5 py-8 text-center text-xs text-slate-400">
        <div className="flex flex-wrap justify-center gap-4">
          <a href="/kebijakan-privasi" className="hover:text-cyan-300">Kebijakan Privasi</a>
          <a href="/syarat-layanan" className="hover:text-cyan-300">Syarat Layanan</a>
          <a href="/lapor-konten" className="hover:text-fuchsia-300">Lapor Konten</a>
        </div>
        <p className="mt-4">© Quickly AI</p>
      </footer>
    </main>
  );
}
