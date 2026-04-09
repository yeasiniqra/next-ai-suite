export type DevToolBoxGenerateResponse =
  | { result: string }
  | { response: string }
  | { output: string }
  | Record<string, unknown>;

const DEVTOOLBOX_BASE = "https://devtoolbox-api.devtoolbox-api.workers.dev";

export async function devtoolboxGenerate(prompt: string) {
  const res = await fetch(`${DEVTOOLBOX_BASE}/ai/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`DevToolBox error (${res.status}): ${text || res.statusText}`);
  }

  const data = (await res.json()) as DevToolBoxGenerateResponse;
  const maybe =
    (typeof (data as any).result === "string" && (data as any).result) ||
    (typeof (data as any).response === "string" && (data as any).response) ||
    (typeof (data as any).output === "string" && (data as any).output);

  if (maybe) return maybe;
  return JSON.stringify(data);
}

