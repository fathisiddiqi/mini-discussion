import { InferSelectModel, relations } from "drizzle-orm";
import * as s from "drizzle-orm/sqlite-core";
import { userTable } from "./user";

export const discussionTable = s.sqliteTable(
  "discussions",
  {
    id: s.integer("id").primaryKey({ autoIncrement: true }),
    content: s.text("content").notNull(),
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

export const discussionRelations = relations(discussionTable, ({ one }) => ({
  createdBy: one(userTable, {
    fields: [discussionTable.createdById],
    references: [userTable.id],
  }),
}));

export type Discussion = InferSelectModel<typeof discussionTable>;
