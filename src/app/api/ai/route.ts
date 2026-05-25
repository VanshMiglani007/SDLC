import { NextResponse } from "next/server";
import { generateAiResponse } from "@/lib/ai/generate";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    type: "analysis" | "documentation" | "tests" | "review" | "bugs";
    input: string;
  };

  if (!body?.type || !body?.input) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const output = await generateAiResponse(body.type, body.input);
  return NextResponse.json({ output });
}
