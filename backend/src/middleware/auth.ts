import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config";
import { Role } from "../data/users";
import { sendError } from "../utils/response";

export interface AuthUser {
  id: string;
  role: Role;
  orgId: string | null;
  name: string;
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.token;
  if (!token) return sendError(res, 401, "UNAUTHENTICATED", "Please log in.");
  try {
    res.locals.user = jwt.verify(token, config.jwtSecret) as AuthUser;
    next();
  } catch {
    return sendError(res, 401, "INVALID_TOKEN", "Session expired. Please log in again.");
  }
}

export const requireRole =
  (...roles: Role[]) =>
  (_req: Request, res: Response, next: NextFunction) => {
    const user = res.locals.user as AuthUser;
    if (!roles.includes(user.role)) {
      return sendError(res, 403, "FORBIDDEN", "You do not have access to this resource.");
    }
    next();
  };