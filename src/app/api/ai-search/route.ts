import { devtoolboxGenerate } from "../_shared/devtoolbox";

export const runtime = "nodejs";

type WikiOpenSearchResponse = [
  string,
  string[],
  string[],
  string[],
];

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { query?: string };
    const query = body.query?.trim();
    if (!query) {
      return Response.json({ error: "Missing query." }, { status: 400 });
    }

    const wikiUrl = new URL("https://en.wikipedia.org/w/api.php");
    wikiUrl.searchParams.set("action", "opensearch");
    wikiUrl.searchParams.set("search", query);
    wikiUrl.searchParams.set("limit", "6");
    wikiUrl.searchParams.set("namespace", "0");
    wikiUrl.searchParams.set("format", "json");
    wikiUrl.searchParams.set("origin", "*");

    const wikiRes = await fetch(wikiUrl.toString(), {
      headers: { "Accept": "application/json" },
    });
    if (!wikiRes.ok) {
      const text = await wikiRes.text().catch(() => "");
      return Response.json(
        { error: `Wikipedia error (${wikiRes.status}): ${text || wikiRes.statusText}` },
        { status: 502 },
      );
    }

    const wikiData = (await wikiRes.json()) as WikiOpenSearchResponse;
    const titles = wikiData[1] ?? [];
    const descs = wikiData[2] ?? [];
    const links = wikiData[3] ?? [];

    const items = titles.map((t, i) => ({
      title: t,
      description: descs[i] ?? "",
      url: links[i] ?? "",
    }));

    const context = items
      .map(
        (it, idx) =>
          `${idx + 1}. ${it.title}\n${it.description}\n${it.url}`.trim(),
      )
      .join("\n\n");

    const prompt = `You are an assistant that answers based on Wikipedia search results.

User query: ${query}

Top Wikipedia results:
${context || "(no results)"}

Task:
- Give a short answer (3-6 bullet points).
- Include 1-3 relevant links from the results if present.
`;

    const answer = await devtoolboxGenerate(prompt);
    return Response.json({ items, answer });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Unknown error" },
      { status: 500 },
    );
  }
}

