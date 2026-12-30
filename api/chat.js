import { portfolioPrompt } from "../server/portfolioPrompt.js";

const MODEL = "gpt-6-luna";
const MAX_BODY_CHARS = 20_000;
const MAX_HISTORY = 8; // mensajes anteriores que se envían como contexto
const MAX_USER_CHARS = 500;
const MAX_ASSISTANT_CHARS = 1500;
const MAX_OUTPUT_TOKENS = 500;

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

// Solo acepta peticiones hechas desde la propia web
function isSameOrigin(request) {
  try {
    return new URL(request.headers.get("origin")).host === request.headers.get("host");
  } catch {
    return false;
  }
}

function parseMessages(raw) {
  if (raw.length > MAX_BODY_CHARS) return null;

  let messages;
  try {
    messages = JSON.parse(raw)?.messages;
  } catch {
    return null;
  }
  if (!Array.isArray(messages) || messages.length === 0) return null;

  const recent = messages.slice(-(MAX_HISTORY + 1));
  const valid = recent.every(
    (m) =>
      (m?.role === "user" || m?.role === "assistant") &&
      typeof m.content === "string" &&
      m.content.trim() !== ""
  );
  if (!valid || recent.at(-1).role !== "user") return null;

  return recent.map(({ role, content }) => ({
    role,
    content: content.trim().slice(0, role === "user" ? MAX_USER_CHARS : MAX_ASSISTANT_CHARS),
  }));
}

function extractText(data) {
  return (data.output ?? [])
    .filter((item) => item.type === "message")
    .flatMap((item) => item.content ?? [])
    .filter((part) => part.type === "output_text")
    .map((part) => part.text)
    .join("")
    .trim();
}

export async function POST(request) {
  if (!isSameOrigin(request)) return json({ error: "forbidden" }, 403);

  const messages = parseMessages(await request.text());
  if (!messages) return json({ error: "invalid_request" }, 400);

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error("Falta la variable OPENAI_API_KEY");
    return json({ error: "unavailable" }, 503);
  }

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: MODEL,
        instructions: portfolioPrompt,
        input: messages,
        reasoning: { effort: "none" },
        max_output_tokens: MAX_OUTPUT_TOKENS,
        store: false,
      }),
      signal: AbortSignal.timeout(20_000),
    });

    if (!response.ok) {
      const { error } = await response.json().catch(() => ({}));
      console.error("Error de OpenAI:", response.status, error?.code ?? error?.type);
      return json({ error: "unavailable" }, 502);
    }

    const reply = extractText(await response.json());
    return reply ? json({ reply }) : json({ error: "unavailable" }, 502);
  } catch (error) {
    console.error("No se pudo consultar OpenAI:", error.name);
    return json({ error: "unavailable" }, 502);
  }
}
