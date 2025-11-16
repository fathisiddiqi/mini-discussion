import z from "zod";
import { userResponseSchema } from "./user";

export const createReplySchema = z.object({
  message: z.string(),
  parentId: z.number().optional(),
});

type ReplyResponse = {
  id: number;
  message: string;
  parent?: ReplyResponse | null;
  replies?: ReplyResponse[] | null;
  createdBy: z.infer<typeof userResponseSchema>;
  createdAt: number;
  updatedAt: number;
};

export const replyResponseSchema: z.ZodType<ReplyResponse> = z.lazy(() =>
  z.object({
    id: z.number(),
    message: z.string(),
    parent: replyResponseSchema.nullable(),
    replies: z.array(replyResponseSchema).nullable(),
    createdBy: userResponseSchema,
    createdAt: z.number(),
    updatedAt: z.number(),
  })
);

export const repliesResponseSchama = z.array(replyResponseSchema);
