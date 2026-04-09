"use client";

import { useState } from "react";

type Show = {
  id: number;
  name: string;
  url: string;
  genres: string[];
  language: string;
  premiered: string;
  rating: number | null;
  summary: string;
};

export default function RecommendPage() {
  const [preferences, setPreferences] = useState(
    "I like fast-paced sci-fi, clever dialogue, and minimal romance.",
  );
  const [seed, setSeed] = useState("sci-fi");
  const [shows, setShows] = useState<Show[]>([]);
  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    const p = preferences.trim();
    if (!p) return;

    setLoading(true);
    setError(null);
    setRecommendation("");
    setShows([]);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preferences: p, seed: seed.trim() }),
      });
      const data = (await res.json()) as {
        shows?: Show[];
        recommendation?: string;
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
      setShows(data.shows ?? []);
      setRecommendation(data.recommendation ?? "");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">AI Recommendation</h1>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Uses a free public TV catalog (TVMaze) + AI ranking.
        </p>
      </div>

      <div className="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-zinc-950">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="text-sm font-medium">Your preferences</div>
            <textarea
              value={preferences}
              onChange={(e) => setPreferences(e.target.value)}
              rows={5}
              className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-black/30 dark:border-white/10 dark:bg-black dark:focus:border-white/30"
            />
          </div>
          <div className="space-y-2">
            <div className="text-sm font-medium">Seed query (TVMaze)</div>
            <input
              value={seed}
              onChange={(e) => setSeed(e.target.value)}
              placeholder="e.g. comedy, thriller, anime"
              className="h-11 w-full rounded-xl border border-black/10 bg-white px-3 text-sm outline-none focus:border-black/30 dark:border-white/10 dark:bg-black dark:focus:border-white/30"
            />
            <button
              onClick={() => void run()}
              disabled={!preferences.trim() || loading}
              className="h-11 w-full rounded-xl bg-zinc-950 px-4 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-black"
            >
              {loading ? "Generating…" : "Get recommendations"}
            </button>
          </div>
        </div>
        {error ? (
          <div className="mt-3 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-200">
            {error}
          </div>
        ) : null}
      </div>

      {recommendation ? (
        <div className="rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-zinc-950">
          <div className="text-sm font-medium text-zinc-950 dark:text-zinc-50">
            Recommendations
          </div>
          <div className="mt-2 whitespace-pre-wrap text-sm leading-6 text-zinc-700 dark:text-zinc-300">
            {recommendation}
          </div>
        </div>
      ) : null}

      {shows.length ? (
        <div className="rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-zinc-950">
          <div className="text-sm font-medium text-zinc-950 dark:text-zinc-50">
            Candidate shows (fetched)
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {shows.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-black/10 p-4 hover:border-black/20 dark:border-white/10 dark:hover:border-white/20"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-zinc-500">
                    {s.rating ?? "n/a"}
                  </div>
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  {(s.genres || []).join(", ") || "Unknown genres"}
                </div>
                <div className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                  {s.summary || "No summary available."}
                </div>
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

