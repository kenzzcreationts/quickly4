import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quickly AI — Belajar, Coding, dan Berkarya Lebih Cepat",
  description: "Platform AI Indonesia untuk koding, belajar, membuat video, dan foto."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="scanlines min-h-screen bg-[#07030f] text-slate-200 antialiased">{children}</body>
    </html>
  );
}
