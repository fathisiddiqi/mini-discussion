import { ReplyWithRelations } from "../db/schema";
import { mapUserToResponse } from "../user";
import { ReplyResponse } from "@repo/schema";

export const mapRepliesToResponse = (
  replies: ReplyWithRelations[]
): ReplyResponse[] => {
  const result = [];
  const repliesMap: Record<number, ReplyResponse> = {};

  for (const reply of replies) {
    repliesMap[reply.id] = {
      id: reply.id,
      message: reply.message,
      discussionId: reply.discussionId,
      createdAt: reply.createdAt,
      updatedAt: reply.updatedAt,
      createdBy: mapUserToResponse(reply.createdBy!),
      parent: reply.parent ? mapReplyToResponse(reply.parent) : undefined,
      replies: [],
    };
  }

  for (const reply of replies) {
    const node = repliesMap[reply.id];
    if (reply.parentId === null) {
      result.push(node);
    } else {
      let parent = repliesMap[reply.parentId];
      if (parent && parent.replies) {
        parent.replies.push(node);
      } else {
        parent = {
          ...node,
          replies: [node],
        };
      }
    }
  }

  return result;
};

export const mapReplyToResponse = (
  reply: ReplyWithRelations
): ReplyResponse => {
  return {
    id: reply.id,
    parent: reply.parent ? mapReplyToResponse(reply.parent) : undefined,
    message: reply.message,
    createdBy: mapUserToResponse(reply.createdBy!),
    discussionId: reply.discussionId,
    createdAt: reply.createdAt,
    updatedAt: reply.updatedAt,
  };
};
