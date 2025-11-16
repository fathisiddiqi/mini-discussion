import { Hono } from "hono";
import { HttpContext } from "../types";
import { validator } from "hono/validator";
import { createDiscussionSchema, discussionResponseSchema } from "@repo/schema";
import { successResponse } from "../response";
import { Discussion, User } from "../db/schema";
import z from "zod";
import * as discussionModel from "./model";
import { jwtMiddleware } from "../middleware";
import { mapUserToResponse } from "../user";

const discussionAPI = new Hono<HttpContext>();

discussionAPI.post(
  "/",
  validator("json", (value, c) => {
    const parsed = createDiscussionSchema.safeParse(value);
    if (!parsed.success) {
      throw parsed.error;
    }

    return parsed.data;
  }),
  jwtMiddleware,
  async (c) => {
    const body = c.req.valid("json");
    const currentUser = c.get("currentUser");

    const newDiscussion = await discussionModel.create(c.var.db, {
      createdById: currentUser.id,
      content: body.content,
      createdAt: new Date().getTime(),
      updatedAt: new Date().getTime(),
    } as Discussion);

    const discussion = await discussionModel.getById(
      c.var.db,
      newDiscussion.id
    );

    return successResponse(c, mapDiscussionToResponse(discussion!));
  }
);

discussionAPI.get("/", async (c) => {
  const discussions = await discussionModel.gets(c.var.db);

  return successResponse(
    c,
    discussions?.map((discussion) => mapDiscussionToResponse(discussion))
  );
});

const mapDiscussionToResponse = (
  discussion: Discussion & {
    createdBy: User;
  }
): z.infer<typeof discussionResponseSchema> => {
  return {
    id: discussion.id,
    content: discussion.content,
    createdBy: mapUserToResponse(discussion.createdBy),
    createdAt: discussion.createdAt,
    updatedAt: discussion.updatedAt,
  };
};

export default discussionAPI;
