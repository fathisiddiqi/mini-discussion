import { Hono } from "hono";
import { HttpContext } from "../types";
import { successResponse } from "../response";
import { loginSchema, authResponseSchema, registerSchema } from "@repo/schema";
import z from "zod";
import { validator } from "hono/validator";
import * as userModel from "../user/model";
import { BadRequestError, UnauthorizedError } from "../error";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../db/schema";

const authAPI = new Hono<HttpContext>();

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

authAPI.post(
  "/register",
  validator("json", (value, c) => {
    const parsed = registerSchema.safeParse(value);
    if (!parsed.success) {
      throw parsed.error;
    }

    return parsed.data;
  }),
  async (c) => {
    const body = c.req.valid("json");

    const existUser = await userModel.getByUsername(c.var.db, body.username);
    if (existUser) {
      throw new BadRequestError("user has exists!");
    }

    const saltRound = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(body.password, saltRound);

    const newUser = await userModel.create(c.var.db, {
      name: body.username,
      username: body.username,
      password: hashedPassword,
      createdAt: new Date().getTime(),
      updatedAt: new Date().getTime(),
    } as User);

    const token = jwt.sign({ id: newUser.id }, c.env.JWT_SECRET);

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
