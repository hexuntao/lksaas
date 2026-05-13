import type {
  AiProvider,
  AiRequest,
  AiResponse,
  MastraProviderConfig,
} from "@/ai/types";

function getMastraApiKey(config: MastraProviderConfig) {
  return process.env[config.apiKeyEnv] ?? "";
}

export function createMastraProvider(config: MastraProviderConfig): AiProvider {
  return {
    async invoke(request: AiRequest): Promise<AiResponse> {
      const apiKey = getMastraApiKey(config);

      if (!config.endpoint || !apiKey) {
        return {
          ok: false,
          provider: "mastra",
          message: "Mastra provider is not configured.",
          disabled: true,
        };
      }

      // 当前只保留 Mastra 接缝，不在模板默认启用任何 AI runtime 或第三方模型 provider。
      return {
        ok: false,
        provider: "mastra",
        message: `Mastra runtime boundary reserved for input length ${request.input.length}.`,
        disabled: true,
      };
    },
  };
}
