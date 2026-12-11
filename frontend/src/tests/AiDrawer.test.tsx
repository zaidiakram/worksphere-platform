import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect, afterEach } from "vitest";
import { AiDrawer } from "@/components/ai/AiDrawer";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

describe("AiDrawer", () => {
  it("failure path: shows a safe error when the AI provider is down", async () => {
    vi.spyOn(global, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          error: { code: "AI_UNAVAILABLE", message: "AI provider is unavailable." },
        }),
        { status: 503 }
      )
    );
    const user = userEvent.setup();
    render(<AiDrawer />);
    await user.click(screen.getByRole("button", { name: /ask ai/i }));
    await user.type(screen.getByLabelText("Ask the assistant"), "website");
    await user.click(screen.getByRole("button", { name: /send/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "AI provider is unavailable."
    );
  });

  it("disabled: renders nothing when the feature flag is false", () => {
    vi.stubEnv("NEXT_PUBLIC_AI_ENABLED", "false");
    render(<AiDrawer />);
    expect(screen.queryByRole("button", { name: /ask ai/i })).not.toBeInTheDocument();
  });
});