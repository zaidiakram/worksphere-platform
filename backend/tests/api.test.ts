import request from "supertest";
import { describe, it, expect } from "vitest";
import { createApp } from "../src/app";

const app = createApp();

// Helper: login karke cookie wala agent wapas deta hai
async function loginAs(email: string) {
  const agent = request.agent(app);
  await agent
    .post("/api/v1/auth/login")
    .send({ email, password: "Password@123" });
  return agent;
}

describe("Success path", () => {
  it("logs in with valid credentials and sets httpOnly cookie", async () => {
    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "admin@worksphere.test", password: "Password@123" });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.requestId).toBeDefined();
    expect(res.headers["set-cookie"][0]).toContain("HttpOnly");
  });

  it("lets a member open their own dashboard", async () => {
    const member = await loginAs("member@acme.test");
    const res = await member.get("/api/v1/dashboard/member");
    expect(res.status).toBe(200);
    expect(res.body.data.assignedTasks).toBeDefined();
  });
});

describe("Invalid input", () => {
  it("rejects a badly formatted email with 400", async () => {
    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "not-an-email", password: "x" });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });
});

describe("Authorization / boundary", () => {
  it("blocks unauthenticated access with 401", async () => {
    const res = await request(app).get("/api/v1/dashboard/member");
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe("UNAUTHENTICATED");
  });

  it("blocks a member from the admin dashboard with 403", async () => {
    const member = await loginAs("member@acme.test");
    const res = await member.get("/api/v1/dashboard/admin");
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe("FORBIDDEN");
  });
});

describe("Failure path", () => {
  it("returns 401 for a wrong password", async () => {
    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "admin@worksphere.test", password: "WrongPass123" });
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe("INVALID_CREDENTIALS");
  });

  it("returns a safe 404 without leaking internals", async () => {
    const res = await request(app).get("/does-not-exist");
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(JSON.stringify(res.body)).not.toContain("stack");
  });
});