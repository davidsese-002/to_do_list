import { RequestHandler } from "express";
import { ZodSchema } from "zod";
import { AppError } from "../utils/AppError";

export const validate =
  (schema: ZodSchema): RequestHandler =>
  (req, _res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const issue = result.error.issues[0];
      const field = issue?.path.join(".");
      return next(new AppError(400, field ? `${field} ${issue.message}` : issue?.message ?? "Invalid input"));
    }
    req.body = result.data;
    next();
  };
