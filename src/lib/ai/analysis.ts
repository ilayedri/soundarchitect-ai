import { AIProviderError } from "@/lib/ai/types";
import type {
  AIErrorCode,
  AIProvider,
  ProjectAnalysis,
  ProjectCopilotRequest,
  ProjectCopilotResponse,
  VisionAnalysisInput,
} from "@/lib/ai/types";

export async function analyzeProjectImagesWithProvider(params: {
  provider: AIProvider;
  input: VisionAnalysisInput;
}): Promise<ProjectAnalysis> {
  return params.provider.analyzeProjectImages(params.input);
}

export async function askProjectCopilotWithProvider(params: {
  provider: AIProvider;
  input: ProjectCopilotRequest;
}): Promise<ProjectCopilotResponse> {
  return params.provider.askProjectCopilot(params.input);
}

export function mapAIErrorToHttp(error: unknown): { status: number; code: AIErrorCode; message: string } {
  if (error instanceof AIProviderError) {
    switch (error.code) {
      case "INVALID_API_KEY":
        return {
          status: 401,
          code: "INVALID_API_KEY",
          message: "AI credentials are invalid. Please verify OpenAI configuration.",
        };
      case "RATE_LIMIT":
        return {
          status: 429,
          code: "RATE_LIMIT",
          message: "AI service is busy right now. Please retry in a minute.",
        };
      case "INVALID_IMAGE":
        return {
          status: 400,
          code: "INVALID_IMAGE",
          message: "One or more uploaded images are invalid. Please upload clear image files and retry.",
        };
      case "TIMEOUT":
        return {
          status: 504,
          code: "TIMEOUT",
          message: "AI analysis timed out. Please retry with fewer images.",
        };
      case "NETWORK_ERROR":
        return {
          status: 503,
          code: "NETWORK_ERROR",
          message: "Network issue while contacting AI provider. Please retry shortly.",
        };
      case "INVALID_RESPONSE":
        return {
          status: 502,
          code: "INVALID_RESPONSE",
          message: "AI returned an unexpected response. Please retry.",
        };
      case "UNSUPPORTED_PROVIDER":
        return {
          status: 400,
          code: "UNSUPPORTED_PROVIDER",
          message: "Selected AI provider is not integrated yet.",
        };
      default:
        return {
          status: 500,
          code: "UNKNOWN",
          message: "AI analysis failed unexpectedly. Please retry.",
        };
    }
  }

  return {
    status: 500,
    code: "UNKNOWN",
    message: "AI analysis failed unexpectedly. Please retry.",
  };
}
