import Link from "next/link";
export default function PixelButton({ href, children, variant = "cyan", className = "" }: {
  href?: string; children: React.ReactNode; variant?: "cyan" | "magenta"; className?: string;
}) {
  const color = variant === "magenta" ? "border-fuchsia-500 text-fuchsia-300" : "border-cyan-400 text-cyan-300";
  const cls = `pixel-btn inline-block bg-black/60 px-5 py-3 font-pixel text-[11px] uppercase ${color} ${className}`;
  return href ? <Link href={href} className={cls}>{children}</Link> : <button className={cls}>{children}</button>;
}
