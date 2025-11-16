import { Context, Next } from "hono";
import { HttpContext } from "./types";
import pino from "pino";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./db/schema";
import jwt from "jsonwebtoken";
import { UnauthorizedError } from "./error";
import * as userModel from "./user/model";

const pinoLogger = pino();

export const loggerMiddleware = async (c: Context<HttpContext>, next: Next) => {
  c.set("logger", pinoLogger.child({ requestId: c.var.requestId }));
  await next();
};

export const dbMiddleware = async (c: Context<HttpContext>, next: Next) => {
  const db = drizzle(c.env.DB, { schema: schema });
  c.set("db", db);

  await next();
};

export const jwtMiddleware = async (c: Context<HttpContext>, next: Next) => {
  const header = c.req.header("Authorization");
  if (!header) {
    throw new UnauthorizedError("invalid bearer token");
  }

  const splittedHeader = header?.split(" ");
  if (splittedHeader?.length < 2) {
    throw new UnauthorizedError("invalid bearer token");
  }

  try {
    const decoded = jwt.verify(splittedHeader[1], c.env.JWT_SECRET) as {
      id: number;
      iat: number;
    };
    if (!decoded) {
      throw new UnauthorizedError("invalid token");
    }

    const user = await userModel.getById(c.var.db, decoded.id);
    if (!user) {
      throw new UnauthorizedError("invalid user");
    }

    c.set("currentUser", user);
    await next();
  } catch (err) {
    throw new UnauthorizedError("invalid token");
  }
};
