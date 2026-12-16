import { ErrorRequestHandler, RequestHandler } from "express";
import mongoose from "mongoose";
import { AppError } from "../utils/AppError";

export const notFound: RequestHandler = (req, _res, next) => {
  next(new AppError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  let status = 500;
  let message = "Something went wrong";

  if (err instanceof AppError) {
    status = err.status;
    message = err.message;
  } else if (err instanceof mongoose.Error.CastError) {
    status = 400;
    message = "Invalid id";
  } else if (err instanceof mongoose.Error.ValidationError) {
    status = 400;
    message = Object.values(err.errors)[0]?.message ?? "Validation failed";
  } else if (typeof err === "object" && err !== null && (err as { code?: number }).code === 11000) {
    status = 409;
    message = "That email is already registered";
  } else {
    console.error(err);
  }

  res.status(status).json({ message });
};
