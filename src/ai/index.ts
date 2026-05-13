import type { AiRequest, AiResponse } from "@/ai/types";
import { websiteConfig } from "@/config/website";

import { getAiProvider } from "./provider";

export function isAiEnabled() {
  return websiteConfig.ai.enableAI;
}

export async function handleAiRequest(request: AiRequest): Promise<AiResponse> {
  if (!isAiEnabled()) {
    return {
      ok: false,
      provider: "mastra",
      message: "AI is disabled by websiteConfig.ai.enableAI.",
      disabled: true,
    };
  }

  return getAiProvider().invoke(request);
}
