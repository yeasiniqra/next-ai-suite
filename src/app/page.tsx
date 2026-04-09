import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Next AI Suite
        </h1>
        <p className="max-w-2xl text-zinc-700 dark:text-zinc-300">
          A small Next.js + Tailwind project with 4 AI-style features powered by
          free/public APIs (no API keys).
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FeatureCard
          title="Chatbot"
          description="Multi-turn chat powered by a free text-generation endpoint."
          href="/chatbot"
        />
        <FeatureCard
          title="AI Search"
          description="Search Wikipedia, then ask the AI to summarize results."
          href="/ai-search"
        />
        <FeatureCard
          title="AI Recommendation"
          description="Get recommendations based on your preferences + real show data."
          href="/recommend"
        />
        <FeatureCard
          title="AI Text Generator"
          description="Generate marketing copy, emails, blog snippets, and more."
          href="/text-generator"
        />
      </div>

      <div className="rounded-2xl border border-black/10 bg-white p-5 text-sm text-zinc-700 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-300">
        <div className="font-medium text-zinc-950 dark:text-zinc-50">
          Free APIs used
        </div>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            DevToolBox AI (text generation / summarization):{" "}
            <a
              className="underline underline-offset-4"
              href="https://devtoolbox-api.devtoolbox-api.workers.dev/"
              target="_blank"
              rel="noreferrer"
            >
              devtoolbox-api.devtoolbox-api.workers.dev
            </a>
          </li>
          <li>Wikipedia Opensearch (search)</li>
          <li>TVMaze (show catalog data)</li>
        </ul>
      </div>
    </div>
  );
}

function FeatureCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-black/10 bg-white p-5 transition hover:-translate-y-0.5 hover:border-black/20 hover:shadow-sm dark:border-white/10 dark:bg-zinc-950 dark:hover:border-white/20"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="text-lg font-semibold tracking-tight">{title}</div>
        <div className="text-zinc-400 transition group-hover:text-zinc-600 dark:group-hover:text-zinc-200">
          →
        </div>
      </div>
      <div className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
        {description}
      </div>
    </Link>
  );
}
