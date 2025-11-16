import { InferSelectModel, relations } from "drizzle-orm";
import * as s from "drizzle-orm/sqlite-core";
import { userTable } from "./user";

export const replyTable = s.sqliteTable(
  "replies",
  {
    id: s.integer("id").primaryKey({ autoIncrement: true }),
    message: s.text("message").notNull(),
    parentId: s.integer("parent_id"),
    createdById: s
      .integer("created_by_id")
      .notNull()
      .references(() => userTable.id),
    createdAt: s.integer("createdAt").notNull(),
    updatedAt: s.integer("updatedAt").notNull(),
    deletedAt: s.integer("deletedAt"),
  },
  (table) => ({})
);

export const discussionRelations = relations(replyTable, ({ one }) => ({
  createdBy: one(userTable, {
    fields: [replyTable.createdById],
    references: [userTable.id],
  }),
  parent: one(replyTable, {
    fields: [replyTable.parentId],
    references: [replyTable.id],
  }),
}));

export type Discussion = InferSelectModel<typeof replyTable>;
