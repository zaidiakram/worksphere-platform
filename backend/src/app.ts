import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { requestId } from "./middleware/requestId";
import { errorHandler } from "./middleware/errorHandler";
import { authRouter } from "./routes/auth";
import { dashboardRouter } from "./routes/dashboard";
import { aiRouter } from "./routes/ai";
import { sendError } from "./utils/response";

export function createApp() {
  const app = express();
  app.use(requestId);
  app.use(helmet());
  app.use(express.json({ limit: "100kb" }));
  app.use(cookieParser());
  
  app.get("/health", (_req, res) => res.json({ status: "ok" }));
  app.use("/api/v1/auth", authRouter);
  app.use("/api/v1/dashboard", dashboardRouter);
  app.use("/api/v1/ai", aiRouter);

  app.use((_req, res) => sendError(res, 404, "NOT_FOUND", "Route not found."));
  app.use(errorHandler);
  return app;
  
}


export default createApp();