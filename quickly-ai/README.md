# Quickly AI

Website AI retro pixel 3D neon futuristik untuk belajar, coding, dan berkarya.

## Stack
- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Node.js API Routes
- PostgreSQL + Prisma
- bcryptjs untuk hashing password
- Zod untuk validasi
- Three.js untuk aksen 3D neon ringan

## Menjalankan
```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev
npm run dev
```

## Environment
Lihat `.env.example`. Jangan pernah menyimpan API key asli di frontend atau commit secret ke repository.

## Keamanan
- Password di-hash dengan bcrypt.
- Session memakai token acak yang disimpan pada cookie `HttpOnly`, `Secure`, dan `SameSite=Lax`.
- Rate limiting untuk login, registrasi, reset password, dan generate AI.
- Validasi input dengan Zod dan sanitasi output sebelum dirender.
- Preview kode berjalan pada iframe sandbox dengan izin minimal.
- Moderasi prompt dan output memblokir konten berbahaya atau ilegal.
- Log keamanan untuk login gagal, permintaan diblokir, dan pelanggaran kebijakan.

## Catatan integrasi AI
`lib/ai.ts` menggunakan placeholder provider. Ganti implementasi `callAIProvider` dengan provider AI Anda dan jangan pernah mengekspos `AI_API_KEY` ke browser.
