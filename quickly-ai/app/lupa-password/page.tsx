export default function LupaPassword() {
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <div className="card-glow fade-in w-full max-w-md rounded-lg p-7 text-center">
        <h1 className="font-pixel text-xs text-cyan-300">LUPA PASSWORD</h1>
        <p className="mt-5 text-sm text-slate-300">Masukkan email Anda. Jika akun terdaftar, kami akan mengirim tautan reset password.</p>
        <form className="mt-5">
          <input type="email" required placeholder="Email" className="w-full rounded bg-black/70 p-3 text-sm" />
          <button className="pixel-btn mt-4 w-full px-4 py-3 text-[10px] text-cyan-300">Kirim Tautan</button>
        </form>
      </div>
    </main>
  );
}
