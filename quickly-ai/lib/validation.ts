import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(60),
  email: z.string().trim().email().max(180),
  password: z.string().min(8).max(72),
  confirmPassword: z.string(),
  acceptTerms: z.literal(true)
}).refine(d => d.password === d.confirmPassword, { message: "Konfirmasi password tidak cocok", path: ["confirmPassword"] });

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1).max(72)
});

export const codeSchema = z.object({
  projectId: z.string().cuid().optional(),
  language: z.enum(["html", "javascript", "python", "react"]),
  instruction: z.string().trim().min(1).max(4000),
  currentCode: z.string().max(100000).default("")
});

export const learnSchema = z.object({
  level: z.enum(["SD", "SMP", "SMA", "MAHASISWA", "UMUM"]),
  task: z.enum(["explain", "summary", "quiz", "check", "plan"]),
  topic: z.string().trim().min(2).max(1000),
  answer: z.string().max(4000).optional()
});

export const mediaSchema = z.object({
  prompt: z.string().trim().min(3).max(1000),
  style: z.string().trim().max(80),
  aspectRatio: z.enum(["1:1", "16:9", "9:16"]),
  duration: z.number().int().min(5).max(15).optional(),
  text: z.string().max(200).optional(),
  count: z.number().int().min(1).max(2).default(1)
});
