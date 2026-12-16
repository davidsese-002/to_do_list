import crypto from "crypto";
import jwt from "jsonwebtoken";
import { env, isProd } from "../config/env";
import User from "../models/User";
import { AppError } from "../utils/AppError";
import { asyncHandler } from "../utils/asyncHandler";
import { isBreached } from "../utils/passwordCheck";

const signToken = (id: string) => jwt.sign({ id }, env.jwtSecret, { expiresIn: "1d" });

const publicUser = (user: { _id: unknown; name: string; email: string }) => ({
  id: String(user._id),
  name: user.name,
  email: user.email,
});

const hashToken = (token: string) => crypto.createHash("sha256").update(token).digest("hex");

const BREACH_MESSAGE = "That password appeared in a known data breach. Choose a different one.";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (await isBreached(password)) throw new AppError(400, BREACH_MESSAGE);
  if (await User.exists({ email })) throw new AppError(409, "That email is already registered");

  const user = await User.create({ name, email, password });
  res.status(201).json({ user: publicUser(user), token: signToken(String(user._id)) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError(401, "Invalid email or password");
  }

  res.json({ user: publicUser(user), token: signToken(String(user._id)) });
});

export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) throw new AppError(401, "Account no longer exists");
  res.json({ user: publicUser(user) });
});

export const requestReset = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  const message = "If that account exists, a reset link has been sent";

  if (!user) return res.json({ message });

  const token = crypto.randomBytes(32).toString("hex");
  user.resetPasswordToken = hashToken(token);
  user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
  await user.save();

  // TODO: send `token` by email. It is only returned in development to ease testing.
  res.json(isProd ? { message } : { message, resetToken: token });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.body;

  const user = await User.findOne({
    resetPasswordToken: hashToken(token),
    resetPasswordExpires: { $gt: new Date() },
  });
  if (!user) throw new AppError(400, "Invalid or expired token");
  if (await isBreached(newPassword)) throw new AppError(400, BREACH_MESSAGE);

  user.password = newPassword;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.json({ message: "Password reset successful" });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  const user = await User.findById(req.userId).select("+password");
  if (!user) throw new AppError(401, "Account no longer exists");
  if (!(await user.comparePassword(oldPassword))) throw new AppError(400, "Old password is incorrect");
  if (await isBreached(newPassword)) throw new AppError(400, BREACH_MESSAGE);

  user.password = newPassword;
  await user.save();

  res.json({ message: "Password updated" });
});
