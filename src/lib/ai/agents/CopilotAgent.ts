import { askProjectCopilotWithProvider } from "@/lib/ai/analysis";
import type { Agent } from "@/lib/ai/agents/base";
import type { CopilotAgentInput, CopilotAgentOutput } from "@/lib/ai/agents/types";

function summarizeRememberedItems(input: CopilotAgentInput) {
  const items: string[] = [];

  items.push(`Project: ${input.request.context.project.name}`);
  items.push(`Customer: ${input.request.context.project.customer}`);

  if (input.request.context.aiImageAnalysis) {
    items.push(`Building type: ${input.request.context.aiImageAnalysis.environment.buildingType}`);
    items.push(`Room purpose: ${input.request.context.aiImageAnalysis.environment.roomPurpose}`);
  }

  if (input.request.context.documents.length > 0) {
    items.push(`Documents attached: ${input.request.context.documents.length}`);
  }

  if (input.request.context.drawings.length > 0) {
    items.push(`Drawings attached: ${input.request.context.drawings.length}`);
  }

  if (input.request.context.futureRecommendations && input.request.context.futureRecommendations.length > 0) {
    items.push("Recommendation context was provided.");
  }

  return items;
}

export class CopilotAgent implements Agent<CopilotAgentInput, CopilotAgentOutput> {
  readonly id = "copilot-agent";

  async execute(input: CopilotAgentInput): Promise<CopilotAgentOutput> {
    const rememberedItems = summarizeRememberedItems(input);

    const response = await askProjectCopilotWithProvider({
      provider: input.provider,
      input: {
        ...input.request,
        message: `${input.request.message}\n\nContext memory:\n- ${rememberedItems.join("\n- ")}`,
      },
    });

    return {
      answer: response.answer,
      contextMemory: {
        projectId: input.request.projectId,
        rememberedItems,
      },
    };
  }
}
