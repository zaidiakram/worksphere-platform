import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { config } from "../config";
import { users } from "../data/users";
import { requireAuth } from "../middleware/auth";
import { sendError, sendSuccess } from "../utils/response";

export const authRouter = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

authRouter.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, "VALIDATION_ERROR", "Invalid email or password format.");
  }
  const { email, password } = parsed.data;
  const user = users.find((u) => u.email === email.toLowerCase());
  const ok = user ? await bcrypt.compare(password, user.passwordHash) : false;

  if (!user || !ok) {
    return sendError(res, 401, "INVALID_CREDENTIALS", "Incorrect email or password.");
  }

  const payload = { id: user.id, role: user.role, orgId: user.orgId, name: user.name };
  const token = jwt.sign(payload, config.jwtSecret, { expiresIn: "1h" });

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: config.isProd,
    maxAge: 60 * 60 * 1000,
  });
  return sendSuccess(res, payload);
});

authRouter.post("/logout", (_req, res) => {
  res.clearCookie("token");
  return sendSuccess(res, { ok: true });
});

authRouter.get("/me", requireAuth, (_req, res) => {
  return sendSuccess(res, res.locals.user);
});