import { Hono } from "hono";
import { HttpContext } from "../types";
import { successResponse } from "../response";
import { loginSchema, authResponseSchema } from "@repo/schema";
import z from "zod";
import { validator } from "hono/validator";
import * as userModel from "../user/model";
import { UnauthorizedError } from "../error";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const authAPI = new Hono<HttpContext>();

const saltRound = 10;

authAPI.post(
  "/login",
  validator("json", (value, c) => {
    const parsed = loginSchema.safeParse(value);
    if (!parsed.success) {
      throw parsed.error;
    }

    return parsed.data;
  }),
  async (c) => {
    const body = c.req.valid("json");

    const existUser = await userModel.getByUsername(c.var.db, body.username);
    if (!existUser) {
      throw new UnauthorizedError("invalid username/password");
    }

    const isCorrectPassword = bcrypt.compareSync(
      body.password,
      existUser.password
    );
    if (!isCorrectPassword) {
      throw new UnauthorizedError("invalid username/password");
    }

    const token = jwt.sign({ id: existUser.id }, c.env.JWT_SECRET);

    return successResponse(c, mapAuthToResponse(token));
  }
);

const mapAuthToResponse = (
  token: string
): z.infer<typeof authResponseSchema> => {
  return {
    token,
  };
};

export default authAPI;
