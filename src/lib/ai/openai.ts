import { parseProjectAnalysis } from "@/lib/ai/parser";
import {
  buildProjectCopilotUserPrompt,
  buildVisionUserPrompt,
  PROJECT_COPILOT_SYSTEM_PROMPT,
  VISION_SYSTEM_PROMPT,
} from "@/lib/ai/prompts";
import { AIProviderError } from "@/lib/ai/types";
import type {
  AIProvider,
  ProjectAnalysis,
  ProjectCopilotRequest,
  ProjectCopilotResponse,
  VisionAnalysisInput,
} from "@/lib/ai/types";

type OpenAIProviderConfig = {
  apiKey: string;
  model: string;
  timeoutMs?: number;
};

type OpenAIResponsesPayload = {
  output_text?: string;
  output?: Array<{
    content?: Array<{
      type?: string;
      text?: string;
    }>;
  }>;
};

function extractText(payload: OpenAIResponsesPayload) {
  if (payload.output_text && payload.output_text.trim().length > 0) {
    return payload.output_text.trim();
  }

  const contentText = payload.output
    ?.flatMap((item) => item.content ?? [])
    .find((item) => item.type === "output_text" || typeof item.text === "string")
    ?.text;

  if (contentText && contentText.trim().length > 0) {
    return contentText.trim();
  }

  throw new AIProviderError("INVALID_RESPONSE", "The AI provider response did not include text output.");
}

export class OpenAIProvider implements AIProvider {
  readonly name = "openai" as const;

  private readonly apiKey: string;
  private readonly model: string;
  private readonly timeoutMs: number;

  constructor(config: OpenAIProviderConfig) {
    this.apiKey = config.apiKey;
    this.model = config.model;
    this.timeoutMs = config.timeoutMs ?? 45000;
  }

  async analyzeProjectImages(input: VisionAnalysisInput): Promise<ProjectAnalysis> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: this.model,
          instructions: VISION_SYSTEM_PROMPT,
          input: [
            {
              role: "user",
              content: [
                {
                  type: "input_text",
                  text: buildVisionUserPrompt(input.images.length),
                },
                ...input.images.map((image) => ({
                  type: "input_image",
                  image_url: image.dataUrl,
                })),
              ],
            },
          ],
        }),
      });

      if (!response.ok) {
        const details = await response.text();

        if (response.status === 401) {
          throw new AIProviderError("INVALID_API_KEY", "Invalid OpenAI API key.");
        }

        if (response.status === 429) {
          throw new AIProviderError("RATE_LIMIT", "OpenAI rate limit reached. Please retry shortly.");
        }

        if (response.status === 400 && /image/i.test(details)) {
          throw new AIProviderError("INVALID_IMAGE", "One or more uploaded images are invalid for analysis.");
        }

        throw new AIProviderError("UNKNOWN", `OpenAI request failed (${response.status}).`);
      }

      const payload = (await response.json()) as OpenAIResponsesPayload;
      const rawText = extractText(payload);

      try {
        return parseProjectAnalysis(rawText);
      } catch {
        throw new AIProviderError("INVALID_RESPONSE", "AI returned an invalid structured response.");
      }
    } catch (error) {
      if (error instanceof AIProviderError) {
        throw error;
      }

      if (error instanceof Error && error.name === "AbortError") {
        throw new AIProviderError("TIMEOUT", "AI analysis timed out. Please retry.");
      }

      throw new AIProviderError("NETWORK_ERROR", "Network error while contacting OpenAI.");
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async askProjectCopilot(input: ProjectCopilotRequest): Promise<ProjectCopilotResponse> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: this.model,
          instructions: PROJECT_COPILOT_SYSTEM_PROMPT,
          input: [
            {
              role: "user",
              content: [
                {
                  type: "input_text",
                  text: buildProjectCopilotUserPrompt({
                    message: input.message,
                    contextJson: JSON.stringify(input.context),
                    historyJson: JSON.stringify(input.history),
                  }),
                },
              ],
            },
          ],
        }),
      });

      if (!response.ok) {
        const details = await response.text();

        if (response.status === 401) {
          throw new AIProviderError("INVALID_API_KEY", "Invalid OpenAI API key.");
        }

        if (response.status === 429) {
          throw new AIProviderError("RATE_LIMIT", "OpenAI rate limit reached. Please retry shortly.");
        }

        throw new AIProviderError("UNKNOWN", `OpenAI request failed (${response.status}): ${details}`);
      }

      const payload = (await response.json()) as OpenAIResponsesPayload;
      const answer = extractText(payload);

      if (!answer || answer.trim().length === 0) {
        throw new AIProviderError("INVALID_RESPONSE", "AI returned an empty copilot response.");
      }

      return { answer };
    } catch (error) {
      if (error instanceof AIProviderError) {
        throw error;
      }

      if (error instanceof Error && error.name === "AbortError") {
        throw new AIProviderError("TIMEOUT", "AI copilot request timed out. Please retry.");
      }

      throw new AIProviderError("NETWORK_ERROR", "Network error while contacting OpenAI.");
    } finally {
      clearTimeout(timeoutId);
    }
  }
}
