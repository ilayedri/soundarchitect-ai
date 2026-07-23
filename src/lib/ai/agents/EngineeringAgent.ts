import type { Agent } from "@/lib/ai/agents/base";
import { EngineeringRecommendationEngine } from "@/lib/recommendations";
import type { EngineeringAgentInput, EngineeringAgentOutput } from "@/lib/ai/agents/types";

function unique(values: string[]) {
  return Array.from(new Set(values.filter((value) => value.trim().length > 0)));
}

export class EngineeringAgent implements Agent<EngineeringAgentInput, EngineeringAgentOutput> {
  readonly id = "engineering-agent";

  private readonly recommendationEngine = new EngineeringRecommendationEngine();

  execute(input: EngineeringAgentInput): EngineeringAgentOutput {
    const combinedMissingInformation = unique([
      ...input.vision.analysis.missingInformation,
      ...input.document.unresolvedQuestions,
      ...input.drawing.installationConstraints,
    ]);

    const enrichedAnalysis = {
      ...input.vision.analysis,
      missingInformation: combinedMissingInformation,
      uncertaintyNotes: unique([
        ...input.vision.analysis.uncertaintyNotes,
        ...input.vision.uncertaintyNotes,
        ...input.document.uncertaintyNotes,
        ...input.drawing.uncertaintyNotes,
      ]),
    };

    const recommendation = this.recommendationEngine.generate({
      project: input.project,
      analysis: enrichedAnalysis,
      documents: input.document.parsedDocuments.map((item) => ({ name: item.fileName })),
      drawings: input.drawing.estimatedSpeakerCoverageAreas.map((area) => ({ name: area })),
      previousRecommendations: input.previousRecommendations,
    });

    return {
      recommendation,
      engineeringConclusions: [
        ...recommendation.engineeringSummary.keyTakeaways,
      ],
      systemStrategy: recommendation.recommendedSystemStrategy.map((item) => `${item.strategy}: ${item.rationale}`),
      reasoning: [
        ...recommendation.engineeringSummary.narrative,
        recommendation.uncertaintyStatement,
      ],
    };
  }
}
