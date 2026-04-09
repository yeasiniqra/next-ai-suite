import { devtoolboxGenerate } from "../_shared/devtoolbox";

export const runtime = "nodejs";

type Message = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { messages?: Message[] };
    const messages = Array.isArray(body.messages) ? body.messages : [];

    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    const userText = lastUser?.content?.trim();

    if (!userText) {
      return Response.json(
        { error: "Missing user message." },
        { status: 400 },
      );
    }

    const history = messages
      .slice(-10)
      .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
      .join("\n");

    const prompt = `You are a helpful chatbot. Keep answers concise and practical.

Conversation so far:
${history}

Assistant:`;

    const text = await devtoolboxGenerate(prompt);
    return Response.json({ text });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Unknown error" },
      { status: 500 },
    );
  }
}

