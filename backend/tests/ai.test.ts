import request from "supertest";
import { describe, it, expect } from "vitest";
import { createApp } from "../src/app";

const app = createApp();

async function loginAs(email: string) {
  const agent = request.agent(app);
  await agent
    .post("/api/v1/auth/login")
    .send({ email, password: "Password@123" });
  return agent;
}

describe("AI assistant (mocked)", () => {
  it("blocks unauthenticated access with 401", async () => {
    const res = await request(app)
      .post("/api/v1/ai/ask")
      .send({ question: "website" });
    expect(res.status).toBe(401);
  });

  it("success: streams an answer with sources for the user's own org", async () => {
    const member = await loginAs("member@acme.test");
    const res = await member
      .post("/api/v1/ai/ask")
      .send({ question: "website homepage" });
    expect(res.status).toBe(200);
    expect(res.text).toContain("Website Redesign");
    expect(res.text).toContain('"type":"done"');
  });

  it("tenant isolation: never returns another org's records", async () => {
    const member = await loginAs("member@acme.test");
    const res = await member
      .post("/api/v1/ai/ask")
      .send({ question: "Globex Secret Launch" });
    expect(res.text).not.toContain("Globex Secret Launch");
  });

  it("invalid input: rejects an empty question with 400", async () => {
    const member = await loginAs("member@acme.test");
    const res = await member.post("/api/v1/ai/ask").send({ question: "" });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });
});