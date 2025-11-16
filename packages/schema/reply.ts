import z from "zod";
import { userResponseSchema } from "./user";
import { discussionResponseSchema } from "./discussion";

export const createReplySchema = z.object({
  message: z.string(),
  parentId: z.number().optional(),
});

export type ReplyResponse = {
  id: number;
  message: string;
  parent?: ReplyResponse;
  replies?: ReplyResponse[];
  discussionId: number;
  createdBy: z.infer<typeof userResponseSchema>;
  createdAt: number;
  updatedAt: number;
};
