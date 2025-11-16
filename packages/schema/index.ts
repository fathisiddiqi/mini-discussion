import z from "zod";

export * from "./discussion";
export * from "./user";

export const idSchema = z.object({
  id: z.number(),
});
