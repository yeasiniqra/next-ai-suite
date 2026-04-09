import { devtoolboxGenerate } from "../_shared/devtoolbox";

export const runtime = "nodejs";

type TvMazeShow = {
  id: number;
  name: string;
  url?: string;
  genres?: string[];
  language?: string;
  premiered?: string;
  rating?: { average?: number | null };
  summary?: string | null;
  image?: { medium?: string; original?: string };
};

type TvMazeSearchItem = { score: number; show: TvMazeShow };

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      preferences?: string;
      seed?: string;
    };
    const preferences = body.preferences?.trim();
    const seed = (body.seed?.trim() || "popular").slice(0, 80);

    if (!preferences) {
      return Response.json(
        { error: "Missing preferences." },
        { status: 400 },
      );
    }

    const tvUrl = new URL("https://api.tvmaze.com/search/shows");
    tvUrl.searchParams.set("q", seed);

    const tvRes = await fetch(tvUrl.toString(), {
      headers: { Accept: "application/json" },
    });
    if (!tvRes.ok) {
      const text = await tvRes.text().catch(() => "");
      return Response.json(
        { error: `TVMaze error (${tvRes.status}): ${text || tvRes.statusText}` },
        { status: 502 },
      );
    }

    const tvData = (await tvRes.json()) as TvMazeSearchItem[];
    const shows = tvData
      .map((x) => x.show)
      .filter(Boolean)
      .slice(0, 12)
      .map((s) => ({
        id: s.id,
        name: s.name,
        url: s.url ?? "",
        genres: s.genres ?? [],
        language: s.language ?? "",
        premiered: s.premiered ?? "",
        rating: s.rating?.average ?? null,
        summary: (s.summary ?? "").replace(/<[^>]*>/g, "").slice(0, 300),
      }));

    const prompt = `You are a recommendation assistant.

User preferences:
${preferences}

Candidate shows (from a public TV catalog):
${shows.map((s) => `- ${s.name} (${s.genres.join(", ") || "Unknown genres"}) rating=${s.rating ?? "n/a"} url=${s.url}`).join("\n")}

Task:
- Recommend exactly 5 items from the candidates that best match preferences (if fewer than 5 are relevant, still pick 5).
- For each: 1 sentence why + include the full url (do not truncate).
- If preferences are unclear, ask 1 short clarifying question at the end.
`;

    const recommendation = await devtoolboxGenerate(prompt);
    return Response.json({ shows, recommendation });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Unknown error" },
      { status: 500 },
    );
  }
}

