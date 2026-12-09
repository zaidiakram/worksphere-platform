import { NextFunction, Request, Response } from "express";
import { sendError } from "../utils/response";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  console.error(`[${res.locals.requestId}]`, err);
  return sendError(res, 500, "INTERNAL_ERROR", "Something went wrong. Please try again.");
}