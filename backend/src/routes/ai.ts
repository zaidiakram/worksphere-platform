import { Router } from "express";
import { z } from "zod";
import { requireAuth, type AuthUser } from "../middleware/auth";
import { sendError } from "../utils/response";
import { buildAnswer } from "../data/aiFixtures";

export const aiRouter = Router();
aiRouter.use(requireAuth);

const askSchema = z.object({ question: z.string().min(1).max(500) });

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

aiRouter.post("/ask", async (req, res) => {
  if (process.env.AI_ENABLED === "false") {
    return sendError(res, 503, "AI_UNAVAILABLE", "AI assistant is turned off.");
  }
  if (process.env.AI_FAIL === "true") {
    return sendError(res, 503, "AI_UNAVAILABLE", "AI provider is unavailable.");
  }
  const parsed = askSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, "VALIDATION_ERROR", "Question is required (max 500 chars).");
  }

  const user = res.locals.user as AuthUser;
  const { text, sources } = buildAnswer(parsed.data.question, user.orgId);

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.flushHeaders();

  let closed = false;
  res.on("close", () => (closed = true));

  for (const word of text.split(" ")) {
    if (closed) return;
    res.write(`data: ${JSON.stringify({ type: "token", text: word + " " })}\n\n`);
    await sleep(60);
  }
  res.write(`data: ${JSON.stringify({ type: "sources", sources })}\n\n`);
  res.write(`data: ${JSON.stringify({ type: "done" })}\n\n`);
  res.end();
});