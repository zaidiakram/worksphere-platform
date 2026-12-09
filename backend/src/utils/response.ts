import { Response } from "express";

export function sendSuccess<T>(res: Response, data: T, status = 200) {
  return res.status(status).json({ success: true, data, requestId: res.locals.requestId });
}

export function sendError(res: Response, status: number, code: string, message: string) {
  return res.status(status).json({
    success: false,
    error: { code, message },
    requestId: res.locals.requestId,
  });
}