import { DrizzleD1Database } from "drizzle-orm/d1";
import * as dbSchema from "../db/schema";
import { and, eq, isNull } from "drizzle-orm";

export const gets = async (db: DrizzleD1Database<typeof dbSchema>) => {
  const result = await db.query.discussionTable.findMany({
    where: isNull(dbSchema.discussionTable.deletedAt),
    with: {
      createdBy: true,
    },
  });

  return result;
};

export const getById = async (
  db: DrizzleD1Database<typeof dbSchema>,
  id: number
) => {
  const result = await db.query.discussionTable.findFirst({
    where: and(eq(dbSchema.discussionTable.id, id)),
    with: {
      createdBy: true,
    },
  });

  return result;
};

export const create = async (
  db: DrizzleD1Database<typeof dbSchema>,
  discussion: dbSchema.Discussion
) => {
  const result = await db
    .insert(dbSchema.discussionTable)
    .values(discussion)
    .returning();

  return result[0];
};
