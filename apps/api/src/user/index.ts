import z from "zod";
import { User } from "../db/schema";
import { userResponseSchema } from "@repo/schema";

export const mapUserToResponse = (
  user: User
): z.infer<typeof userResponseSchema> => {
  return {
    id: user.id,
    name: user.name,
    username: user.username,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};
