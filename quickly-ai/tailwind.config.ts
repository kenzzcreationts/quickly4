import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        neon: { cyan: "#22d3ee", magenta: "#f0f", purple: "#a855f7", dark: "#07030f" }
      },
      fontFamily: { pixel: ["'Press Start 2P'", "monospace"] },
      boxShadow: {
        neon: "0 0 12px #22d3ee, 0 0 30px rgba(34,211,238,.35)",
        magenta: "0 0 12px #f0f, 0 0 30px rgba(255,0,255,.35)"
      }
    }
  },
  plugins: []
} satisfies Config;
