import type { AiTaskType } from "@/lib/ai/generate";

export async function requestAiOutput(type: AiTaskType, input: string) {
  const response = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, input }),
  });

  if (!response.ok) {
    throw new Error("AI request failed");
  }

  const data = (await response.json()) as { output: string };
  return data.output;
}
