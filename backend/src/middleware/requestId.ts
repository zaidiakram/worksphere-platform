import { NextFunction, Request, Response } from "express";
import { randomUUID } from "crypto";

export function requestId(_req: Request, res: Response, next: NextFunction) {
  res.locals.requestId = randomUUID();
  res.setHeader("X-Request-Id", res.locals.requestId);
  next();
}