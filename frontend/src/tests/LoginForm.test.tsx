import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect, beforeEach } from "vitest";
import { LoginForm } from "@/components/forms/LoginForm";

const push = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push, refresh: vi.fn() }),
}));

beforeEach(() => {
  push.mockClear();
  vi.restoreAllMocks();
});

async function fillAndSubmit(email: string, password: string) {
  const user = userEvent.setup();
  if (email) await user.type(screen.getByLabelText("Email"), email);
  if (password) await user.type(screen.getByLabelText("Password"), password);
  await user.click(screen.getByRole("button", { name: /sign in/i }));
}

describe("LoginForm", () => {
  it("success: redirects to the member page after valid login", async () => {
    vi.spyOn(global, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ data: { role: "TEAM_MEMBER" } }), { status: 200 })
    );
    render(<LoginForm />);
    await fillAndSubmit("member@acme.test", "Password@123");
    await waitFor(() => expect(push).toHaveBeenCalledWith("/member"));
  });

  it("invalid input: shows validation error and does not call the API", async () => {
    const spy = vi.spyOn(global, "fetch");
    render(<LoginForm />);
    await fillAndSubmit("bad-email", "123");
    expect(await screen.findByText("Enter a valid email")).toBeInTheDocument();
    expect(spy).not.toHaveBeenCalled();
  });

  it("boundary: shows backend error for wrong credentials and stays on page", async () => {
    vi.spyOn(global, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({ error: { message: "Incorrect email or password." } }),
        { status: 401 }
      )
    );
    render(<LoginForm />);
    await fillAndSubmit("member@acme.test", "WrongPass123");
    expect(await screen.findByText("Incorrect email or password.")).toBeInTheDocument();
    expect(push).not.toHaveBeenCalled();
  });

  it("failure path: shows a safe message when the server is unreachable", async () => {
    vi.spyOn(global, "fetch").mockRejectedValue(new Error("boom"));
    render(<LoginForm />);
    await fillAndSubmit("member@acme.test", "Password@123");
    expect(await screen.findByText(/cannot reach the server/i)).toBeInTheDocument();
    expect(screen.queryByText("boom")).not.toBeInTheDocument();
  });
});