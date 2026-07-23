import { OpenAIProvider } from "@/lib/ai/openai";
import { AIProviderError } from "@/lib/ai/types";
import type { AIProvider, AIProviderName } from "@/lib/ai/types";

export function createAIProvider(params: {
  provider: AIProviderName;
  apiKey: string;
  model: string;
  timeoutMs?: number;
}): AIProvider {
  switch (params.provider) {
    case "openai":
      return new OpenAIProvider({
        apiKey: params.apiKey,
        model: params.model,
        timeoutMs: params.timeoutMs,
      });
    case "anthropic":
    case "google-gemini":
    case "azure-openai":
      throw new AIProviderError(
        "UNSUPPORTED_PROVIDER",
        `Provider ${params.provider} is not integrated yet.`,
      );
    default:
      throw new AIProviderError("UNSUPPORTED_PROVIDER", "Unknown provider configuration.");
  }
}
