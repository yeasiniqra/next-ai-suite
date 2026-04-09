"use client";

import { useState } from "react";

const starterPrompts = [
  "Write a short product description for a smart water bottle.",
  "Generate 5 catchy YouTube titles about learning JavaScript.",
  "Write an email to a customer apologizing for a delayed delivery.",
  "Create a 10-bullet LinkedIn post about building with Next.js.",
];

export default function TextGeneratorPage() {
  const [prompt, setPrompt] = useState(starterPrompts[0]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    const p = prompt.trim();
    if (!p) return;

    setLoading(true);
    setError(null);
    setText("");

    try {
      const res = await fetch("/api/text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: p }),
      });
      const data = (await res.json()) as { text?: string; error?: string };
      if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
      setText(data.text ?? "");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">AI Text Generator</h1>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Paste a prompt and generate text using a free, no-key endpoint.
        </p>
      </div>

      <div className="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-zinc-950">
        <div className="flex flex-wrap gap-2">
          {starterPrompts.map((p) => (
            <button
              key={p}
              onClick={() => setPrompt(p)}
              className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs text-zinc-700 hover:border-black/20 dark:border-white/10 dark:bg-black dark:text-zinc-300 dark:hover:border-white/20"
            >
              {p}
            </button>
          ))}
        </div>

        <div className="mt-3 space-y-3">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={6}
            className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-black/30 dark:border-white/10 dark:bg-black dark:focus:border-white/30"
          />

          <button
            onClick={() => void run()}
            disabled={!prompt.trim() || loading}
            className="h-11 w-full rounded-xl bg-zinc-950 px-4 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-black"
          >
            {loading ? "Generating…" : "Generate"}
          </button>

          {error ? (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {error}
            </div>
          ) : null}
        </div>
      </div>

      {text ? (
        <div className="rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-zinc-950">
          <div className="text-sm font-medium text-zinc-950 dark:text-zinc-50">
            Output
          </div>
          <pre className="mt-2 whitespace-pre-wrap text-sm leading-6 text-zinc-700 dark:text-zinc-300">
            {text}
          </pre>
        </div>
      ) : null}
    </div>
  );
}

