import z from "zod";
import { ReplyWithRelations } from "../db/schema";
import { replyResponseSchema } from "@repo/schema";
import { mapUserToResponse } from "../user";

export const mapRepliesToResponse = (replies: ReplyWithRelations[]) => {
  const result = [];
  const repliesMap: Record<
    number,
    ReplyWithRelations & { childrens: ReplyWithRelations[] }
  > = {};

  for (const reply of replies) {
    repliesMap[reply.id] = { ...reply, childrens: [] };
  }

  for (const reply of replies) {
    const node = repliesMap[reply.id];
    if (reply.parentId === null) {
      result.push(node);
    } else {
      const parent = repliesMap[reply.parentId];
      if (parent) {
        parent.childrens.push(node);
      }
    }
  }

  return result;
};

export const mapReplyToResponse = (
  reply: ReplyWithRelations
): z.infer<typeof replyResponseSchema> => {
  return {
    id: reply.id,
    parent: reply.parent ? mapReplyToResponse(reply.parent) : null,
    message: reply.message,
    createdBy: mapUserToResponse(reply.createdBy!),
    createdAt: reply.createdAt,
    updatedAt: reply.updatedAt,
  };
};
