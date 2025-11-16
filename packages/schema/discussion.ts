import z from "zod";
import { userResponseSchema } from "./user";

export const createDiscussionSchema = z.object({
  content: z.string(),
});

export const discussionResponseSchema = z.object({
  id: z.number(),
  content: z.string(),
  createdBy: userResponseSchema,
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const discussionsResponseSchema = z.array(discussionResponseSchema);
