"use client";

import { useRef, useState } from "react";
import { streamAnswer, type AiSource } from "@/lib/aiStream";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  sources?: AiSource[];
  feedback?: "up" | "down";
}

export function AiDrawer() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const nextId = useRef(1);

  if (process.env.NEXT_PUBLIC_AI_ENABLED === "false") return null;

  async function send() {
    const question = input.trim();
    if (!question || loading) return;
    setInput("");
    setError(null);
    setLoading(true);

    const userId = nextId.current++;
    const botId = nextId.current++;
    setMessages((m) => [
      ...m,
      { id: userId, role: "user", content: question },
      { id: botId, role: "assistant", content: "" },
    ]);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      await streamAnswer(
        question,
        {
          onToken: (t) =>
            setMessages((m) =>
              m.map((x) => (x.id === botId ? { ...x, content: x.content + t } : x))
            ),
          onSources: (s) =>
            setMessages((m) => m.map((x) => (x.id === botId ? { ...x, sources: s } : x))),
        },
        controller.signal
      );
    } catch (e) {
      if ((e as Error).name === "AbortError") {
        setError("Stopped.");
      } else {
        setError((e as Error).message || "AI assistant is unavailable right now.");
      }
      setMessages((m) => m.filter((x) => !(x.id === botId && x.content === "")));
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  }

  function cancel() {
    abortRef.current?.abort();
  }

  function rate(id: number, value: "up" | "down") {
    setMessages((m) => m.map((x) => (x.id === id ? { ...x, feedback: value } : x)));
  }

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="ai-drawer"
        className="fixed bottom-4 right-4 rounded-full bg-blue-600 px-4 py-2 text-white shadow"
      >
        {open ? "Close AI" : "Ask AI"}
      </button>

      {open && (
        <section
          id="ai-drawer"
          aria-label="AI assistant"
          className="fixed bottom-16 right-4 flex h-96 w-80 max-w-[calc(100vw-2rem)] flex-col rounded border border-gray-300 bg-white shadow-lg"
        >
          <header className="border-b border-gray-200 p-2 text-sm font-semibold text-gray-900">
            WorkSphere AI (mocked)
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-2 text-sm text-gray-900" aria-live="polite">
            {messages.length === 0 && (
              <p className="text-gray-500">Ask about your projects or tasks.</p>
            )}
            {messages.map((m) => (
              <div key={m.id} className={m.role === "user" ? "text-right" : ""}>
                <p
                  className={
                    m.role === "user"
                      ? "inline-block rounded bg-blue-100 px-2 py-1"
                      : "inline-block rounded bg-gray-100 px-2 py-1"
                  }
                >
                  {m.content || (loading ? "Thinking..." : "")}
                </p>
                {m.role === "assistant" && m.sources && m.sources.length > 0 && (
                  <p className="mt-1 text-xs text-gray-600">
                    Sources: {m.sources.map((s) => `${s.type}: ${s.title}`).join(", ")}
                  </p>
                )}
                {m.role === "assistant" && m.content && !loading && (
                  <div className="mt-1 flex gap-2 text-xs">
                    <button
                      onClick={() => rate(m.id, "up")}
                      aria-label="Helpful"
                      aria-pressed={m.feedback === "up"}
                      className={m.feedback === "up" ? "font-bold" : ""}
                    >
                      👍
                    </button>
                    <button
                      onClick={() => rate(m.id, "down")}
                      aria-label="Not helpful"
                      aria-pressed={m.feedback === "down"}
                      className={m.feedback === "down" ? "font-bold" : ""}
                    >
                      👎
                    </button>
                  </div>
                )}
              </div>
            ))}
            {error && (
              <p role="alert" className="text-red-600">
                {error}
              </p>
            )}
          </div>

          <div className="flex gap-1 border-t border-gray-200 p-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              aria-label="Ask the assistant"
              placeholder="Ask something..."
              className="flex-1 rounded border border-gray-300 px-2 py-1 text-gray-900"
            />
            {loading ? (
              <button onClick={cancel} className="rounded border border-gray-300 px-2 text-gray-900">
                Cancel
              </button>
            ) : (
              <button onClick={send} className="rounded bg-blue-600 px-2 text-white">
                Send
              </button>
            )}
          </div>
        </section>
      )}
    </>
  );
}