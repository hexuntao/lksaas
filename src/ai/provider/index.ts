import { websiteConfig } from "@/config/website";

import { createMastraProvider } from "./mastra";

export function getAiProvider() {
  return createMastraProvider(websiteConfig.ai.mastra);
}
