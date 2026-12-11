export interface AiSource {
  type: "project" | "task";
  id: string;
  title: string;
}

interface Handlers {
  onToken: (text: string) => void;
  onSources: (sources: AiSource[]) => void;
}

export async function streamAnswer(
  question: string,
  handlers: Handlers,
  signal: AbortSignal
): Promise<void> {
  const res = await fetch("/api/v1/ai/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
    signal,
  });

  if (!res.ok || !res.body) {
    let message = "AI assistant is unavailable right now.";
    try {
      const body = await res.json();
      message = body?.error?.message ?? message;
    } catch {
      /* body nahi tha, default message */
    }
    throw new Error(message);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";
    for (const evt of events) {
      if (!evt.startsWith("data: ")) continue;
      const data = JSON.parse(evt.slice(6));
      if (data.type === "token") handlers.onToken(data.text);
      if (data.type === "sources") handlers.onSources(data.sources);
    }
  }
}