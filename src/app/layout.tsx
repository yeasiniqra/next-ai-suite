import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next AI Suite",
  description:
    "Next.js + Tailwind demo: Chatbot, AI Search, AI Recommendations, AI Text Generator (free APIs).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-950 dark:bg-black dark:text-zinc-50">
        <header className="sticky top-0 z-50 border-b border-black/10 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-black/60">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
            <Link href="/" className="font-semibold tracking-tight">
              Next AI Suite
            </Link>
            <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <Link
                href="/chatbot"
                className="hover:text-zinc-950 dark:hover:text-white"
              >
                Chatbot
              </Link>
              <Link
                href="/ai-search"
                className="hover:text-zinc-950 dark:hover:text-white"
              >
                AI Search
              </Link>
              <Link
                href="/recommend"
                className="hover:text-zinc-950 dark:hover:text-white"
              >
                AI Recommendation
              </Link>
              <Link
                href="/text-generator"
                className="hover:text-zinc-950 dark:hover:text-white"
              >
                AI Text Generator
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">
          <div className="mx-auto w-full max-w-6xl px-4 py-10">
            {children}
          </div>
        </main>
        <footer className="border-t border-black/10 py-6 text-sm text-zinc-600 dark:border-white/10 dark:text-zinc-400">
          <div className="mx-auto w-full max-w-6xl px-4">
            Uses only free/public APIs (no keys required).
          </div>
        </footer>
      </body>
    </html>
  );
}
