import { Hono } from "hono";
import { HttpContext } from "../types";
import { validator } from "hono/validator";
import {
  createDiscussionSchema,
  createReplySchema,
  discussionResponseSchema,
  idSchema,
} from "@repo/schema";
import { successResponse } from "../response";
import { Discussion, Reply, User } from "../db/schema";
import z from "zod";
import * as discussionModel from "./model";
import * as replyModel from "../reply/model";
import { jwtMiddleware } from "../middleware";
import { mapUserToResponse } from "../user";
import { mapRepliesToResponse, mapReplyToResponse } from "../reply";
import { NotFoundError, ValidationError } from "../error";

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

discussionAPI.post(
  "/:id/replies",
  validator("param", (value, c) => {
    const parsed = idSchema.safeParse(value);
    if (!parsed.success) {
      throw parsed.error;
    }

    if (!Number(parsed.data.id)) {
      throw new ValidationError("invalid id params");
    }

    return parsed.data;
  }),
  validator("json", (value, c) => {
    const parsed = createReplySchema.safeParse(value);
    if (!parsed.success) {
      throw parsed.error;
    }

    return parsed.data;
  }),
  jwtMiddleware,
  async (c) => {
    const params = c.req.valid("param");
    const body = c.req.valid("json");
    const currentUser = c.get("currentUser");
    const discussionId = Number(params.id);

    const discussion = await discussionModel.getById(c.var.db, discussionId);
    if (!discussion) {
      throw new NotFoundError("discussion not found");
    }

    if (body.parentId) {
      const replyFromParent = await replyModel.getById(c.var.db, body.parentId);
      if (!replyFromParent) {
        throw new NotFoundError("parent reply is not found");
      }
    }

    const newReply = await replyModel.create(c.var.db, {
      discussionId: Number(discussionId),
      parentId: body.parentId,
      message: body.message,
      createdById: currentUser.id,
      createdAt: new Date().getTime(),
      updatedAt: new Date().getTime(),
    } as Reply);

    const reply = await replyModel.getById(c.var.db, newReply.id);

    return successResponse(c, mapReplyToResponse(reply!));
  }
);

discussionAPI.get(
  "/:id/replies",
  validator("param", (value, c) => {
    const parsed = idSchema.safeParse(value);
    if (!parsed.success) {
      throw parsed.error;
    }

    if (!Number(parsed.data.id)) {
      throw new ValidationError("invalid id params");
    }

    return parsed.data;
  }),
  async (c) => {
    const discussion = c.req.valid("param");

    const replies = await replyModel.getsByDiscussionId(
      c.var.db,
      Number(discussion.id)
    );

    return successResponse(c, mapRepliesToResponse(replies));
  }
);

export const mapDiscussionToResponse = (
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
