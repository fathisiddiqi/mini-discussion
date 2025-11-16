import z from "zod";

export const userResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  username: z.string(),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const loginSchema = z.object({
  username: z.string().min(3, "min 3 chars"),
  password: z.string().min(8, "min 8 chars"),
});

export const registerSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(8),
});

export const authResponseSchema = z.object({
  token: z.string(),
});
