import { DrizzleD1Database } from "drizzle-orm/d1";
import { userTable } from "../db/schema";
import * as dbSchema from "../db/schema";
import { and, eq, isNull } from "drizzle-orm";

export const getByUsername = async (
  db: DrizzleD1Database<typeof dbSchema>,
  username: string
) => {
  const result = await db.query.userTable.findFirst({
    where: and(eq(userTable.username, username), isNull(userTable.deletedAt)),
  });

  return result;
};

export const getById = async (
  db: DrizzleD1Database<typeof dbSchema>,
  id: number
) => {
  const result = await db.query.userTable.findFirst({
    where: and(eq(userTable.id, id), isNull(userTable.deletedAt)),
  });

  return result;
};

export const create = async (
  db: DrizzleD1Database<typeof dbSchema>,
  user: dbSchema.User
) => {
  const result = await db.insert(userTable).values(user).returning();

  return result[0];
};
