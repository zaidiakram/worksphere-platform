export interface AiSource {
  type: "project" | "task";
  id: string;
  title: string;
  orgId: string;
}

// MOCKED: ye fake project/task records hain, real database nahi
export const records: AiSource[] = [
  { type: "project", id: "p1", title: "Website Redesign", orgId: "acme" },
  { type: "task", id: "t1", title: "Design homepage mockup", orgId: "acme" },
  { type: "task", id: "t2", title: "Fix login bug", orgId: "acme" },
  { type: "project", id: "p9", title: "Globex Secret Launch", orgId: "globex" },
];

// MOCKED: model ka fixed jawab, koi real LLM nahi
export function buildAnswer(question: string, orgId: string | null) {
  const visible = records.filter((r) => r.orgId === orgId);
  const q = question.toLowerCase();
  const matched = visible.filter((r) =>
    q.split(/\s+/).some((w) => w.length > 3 && r.title.toLowerCase().includes(w))
  );
  if (matched.length === 0) {
    return {
      text: "I could not find matching project records. This is a mocked assistant.",
      sources: [] as AiSource[],
    };
  }
  return {
    text: `I found ${matched.length} related item(s): ${matched
      .map((m) => m.title)
      .join(", ")}. (Mocked answer, not verified.)`,
    sources: matched,
  };
}