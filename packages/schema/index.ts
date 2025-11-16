import z from "zod";

export const userResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  username: z.string(),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const loginSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(8),
});

export const registerSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(8),
});

export const authResponseSchema = z.object({
  token: z.string(),
});

export const idSchema = z.object({
  id: z.uuidv4(),
});
