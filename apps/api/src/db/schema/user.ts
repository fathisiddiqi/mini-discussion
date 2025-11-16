import { InferSelectModel, relations } from "drizzle-orm";
import * as s from "drizzle-orm/sqlite-core";
import { discussionTable } from "./discussion";

export const userTable = s.sqliteTable(
  "users",
  {
    id: s.integer("id").primaryKey({ autoIncrement: true }),
    name: s.text("name").notNull(),
    username: s.text("username").unique().notNull(),
    password: s.text("password").notNull(),
    createdAt: s.integer("createdAt").notNull(),
    updatedAt: s.integer("updatedAt").notNull(),
    deletedAt: s.integer("deletedAt"),
  },
  (table) => ({})
);

export const userRelations = relations(userTable, ({ many }) => ({
  discussions: many(discussionTable),
}));

export type User = InferSelectModel<typeof userTable>;
