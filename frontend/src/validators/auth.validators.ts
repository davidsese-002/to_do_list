import { z } from "zod";

const password = z
  .string({ required_error: "is required" })
  .min(12, "must be at least 12 characters")
  .max(128, "must be at most 128 characters");

export const registerSchema = z.object({
  name: z.string({ required_error: "is required" }).trim().min(2, "must be at least 2 characters").max(60),
  email: z.string({ required_error: "is required" }).trim().toLowerCase().email("must be a valid email"),
  password,
});

export const loginSchema = z.object({
  email: z.string({ required_error: "is required" }).trim().toLowerCase().email("must be a valid email"),
  password: z.string({ required_error: "is required" }).min(1, "is required"),
});

export const requestResetSchema = z.object({
  email: z.string({ required_error: "is required" }).trim().toLowerCase().email("must be a valid email"),
});

export const resetPasswordSchema = z.object({
  token: z.string({ required_error: "is required" }).min(1),
  newPassword: password,
});

export const changePasswordSchema = z.object({
  oldPassword: z.string({ required_error: "is required" }).min(1),
  newPassword: password,
});
