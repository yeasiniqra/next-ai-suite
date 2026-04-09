import { devtoolboxGenerate } from "../_shared/devtoolbox";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { prompt?: string };
    const prompt = body.prompt?.trim();

    if (!prompt) {
      return Response.json({ error: "Missing prompt." }, { status: 400 });
    }

    const text = await devtoolboxGenerate(prompt);
    return Response.json({ text });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Unknown error" },
      { status: 500 },
    );
  }
}

