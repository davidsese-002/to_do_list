import { Router } from "express";
import rateLimit from "express-rate-limit";
import {
  changePassword,
  login,
  me,
  register,
  requestReset,
  resetPassword,
} from "../controllers/auth.controller";
import { protect } from "../middleware/auth";
import { validate } from "../middleware/validate";
import {
  changePasswordSchema,
  loginSchema,
  registerSchema,
  requestResetSchema,
  resetPasswordSchema,
} from "../validators/auth.validators";

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many attempts, try again in a few minutes" },
});

router.post("/register", authLimiter, validate(registerSchema), register);
router.post("/login", authLimiter, validate(loginSchema), login);
router.get("/me", protect, me);

router.post("/request-reset", authLimiter, validate(requestResetSchema), requestReset);
router.post("/reset-password", authLimiter, validate(resetPasswordSchema), resetPassword);
router.post("/change-password", protect, validate(changePasswordSchema), changePassword);

export default router;
