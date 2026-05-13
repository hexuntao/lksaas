import { NextResponse } from "next/server";

import { handleAiRequest, isAiEnabled } from "@/ai";

export function GET() {
  return NextResponse.json({
    ok: true,
    enabled: isAiEnabled(),
    provider: "mastra",
  });
}

export async function POST(request: Request) {
  if (!isAiEnabled()) {
    return NextResponse.json(
      {
        ok: false,
        provider: "mastra",
        message: "AI is disabled.",
      },
      { status: 503 },
    );
  }

  const body = (await request.json().catch(() => ({}))) as { input?: unknown };

  if (typeof body.input !== "string" || body.input.length === 0) {
    return NextResponse.json(
      {
        ok: false,
        provider: "mastra",
        message: "Missing input.",
      },
      { status: 400 },
    );
  }

  const result = await handleAiRequest({ input: body.input });

  return NextResponse.json(result, { status: result.ok ? 200 : 503 });
}
