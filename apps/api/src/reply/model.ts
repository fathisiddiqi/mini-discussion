import { DrizzleD1Database } from "drizzle-orm/d1";
import * as dbSchema from "../db/schema";
import { and, eq, isNull } from "drizzle-orm";

export const getsByDiscussionId = async (
  db: DrizzleD1Database<typeof dbSchema>,
  discussionId: number
) => {
  const result = await db.query.replyTable.findMany({
    where: and(
      eq(dbSchema.replyTable.discussionId, discussionId),
      isNull(dbSchema.replyTable.deletedAt)
    ),
    with: {
      createdBy: true,
      parent: {
        with: {
          createdBy: true,
        },
      },
    },
  });

  return result;
};

export const getById = async (
  db: DrizzleD1Database<typeof dbSchema>,
  id: number
) => {
  const result = await db.query.replyTable.findFirst({
    where: and(eq(dbSchema.replyTable.id, id)),
    with: {
      createdBy: true,
      parent: {
        with: {
          createdBy: true,
        },
      },
    },
  });

  return result;
};

export const create = async (
  db: DrizzleD1Database<typeof dbSchema>,
  reply: dbSchema.Reply
) => {
  const result = await db.insert(dbSchema.replyTable).values(reply).returning();

  return result[0];
};
