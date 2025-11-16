import z from "zod";

export * from "./discussion";
export * from "./user";
export * from "./reply";

export const idSchema = z.object({
  id: z.string(),
});
