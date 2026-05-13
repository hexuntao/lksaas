export interface AiRequest {
  input: string;
  metadata?: Record<string, string | number | boolean | null>;
}

export interface AiResponse {
  ok: boolean;
  provider: "mastra";
  message: string;
  disabled?: boolean;
}

export interface AiProvider {
  invoke(request: AiRequest): Promise<AiResponse>;
}

export interface MastraProviderConfig {
  endpoint: string;
  apiKeyEnv: string;
}
