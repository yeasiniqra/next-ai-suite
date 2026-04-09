"use client";

import { useState } from "react";

type Item = { title: string; description: string; url: string };

export default function AiSearchPage() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    const q = query.trim();
    if (!q) return;
    setLoading(true);
    setError(null);
    setAnswer("");
    setItems([]);

    try {
      const res = await fetch("/api/ai-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
      });
      const data = (await res.json()) as {
        items?: Item[];
        answer?: string;
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
      setItems(data.items ?? []);
      setAnswer(data.answer ?? "");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">AI Search</h1>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Searches Wikipedia, then generates a short answer from the results.
        </p>
      </div>

      <div className="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-zinc-950">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. What is reinforcement learning?"
            className="h-11 flex-1 rounded-xl border border-black/10 bg-white px-3 text-sm outline-none focus:border-black/30 dark:border-white/10 dark:bg-black dark:focus:border-white/30"
          />
          <button
            onClick={() => void run()}
            disabled={!query.trim() || loading}
            className="h-11 rounded-xl bg-zinc-950 px-4 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-black"
          >
            {loading ? "Searching…" : "Search"}
          </button>
        </div>
        {error ? (
          <div className="mt-3 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-200">
            {error}
          </div>
        ) : null}
      </div>

      {answer ? (
        <div className="rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-zinc-950">
          <div className="text-sm font-medium text-zinc-950 dark:text-zinc-50">
            Answer
          </div>
          <div className="mt-2 whitespace-pre-wrap text-sm leading-6 text-zinc-700 dark:text-zinc-300">
            {answer}
          </div>
        </div>
      ) : null}

      {items.length ? (
        <div className="rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-zinc-950">
          <div className="text-sm font-medium text-zinc-950 dark:text-zinc-50">
            Top Wikipedia results
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {items.map((it) => (
              <a
                key={it.url || it.title}
                href={it.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-black/10 p-4 hover:border-black/20 dark:border-white/10 dark:hover:border-white/20"
              >
                <div className="font-medium">{it.title}</div>
                <div className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                  {it.description || "No description available."}
                </div>
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

