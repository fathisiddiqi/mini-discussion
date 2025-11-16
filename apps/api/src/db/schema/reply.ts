import { InferSelectModel, relations } from "drizzle-orm";
import * as s from "drizzle-orm/sqlite-core";
import { User, userTable } from "./user";
import { Discussion, discussionTable } from "./discussion";

export const replyTable = s.sqliteTable(
  "replies",
  {
    id: s.integer("id").primaryKey({ autoIncrement: true }),
    message: s.text("message").notNull(),
    discussionId: s
      .integer("discussion_id")
      .notNull()
      .references(() => discussionTable.id),
    parentId: s.integer("parent_id").references((): any => replyTable.id),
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

export const replyRelations = relations(replyTable, ({ one, many }) => ({
  discussion: one(discussionTable, {
    fields: [replyTable.discussionId],
    references: [discussionTable.id],
  }),
  createdBy: one(userTable, {
    fields: [replyTable.createdById],
    references: [userTable.id],
  }),
  parent: one(replyTable, {
    fields: [replyTable.parentId],
    references: [replyTable.id],
    relationName: "replies",
  }),
  childrens: many(replyTable, {
    relationName: "replies",
  }),
}));

export type Reply = InferSelectModel<typeof replyTable>;

export type ReplyWithRelations = Reply & {
  createdBy?: User;
  discussion?: Discussion;
  parent?: Reply | null;
};
