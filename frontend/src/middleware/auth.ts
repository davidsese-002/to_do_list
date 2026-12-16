import { RequestHandler } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../utils/AppError";

export const protect: RequestHandler = (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return next(new AppError(401, "Not authenticated"));
  }

  try {
    const payload = jwt.verify(header.slice(7), env.jwtSecret) as JwtPayload;
    req.userId = payload.id as string;
    next();
  } catch {
    next(new AppError(401, "Session expired, please log in again"));
  }
};
