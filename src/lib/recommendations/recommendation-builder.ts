import type {
  EngineeringDecisionMatrix,
  EngineeringProjectSummary,
  EngineeringRecommendationInput,
  EngineeringRecommendationReport,
  EngineeringRiskItem,
  MissingInformationQuestion,
  SystemStrategyRecommendation,
  EngineeringObservation,
  EngineeringAlternativeSolution,
  EngineeringSummary,
} from "@/lib/recommendations/types";

export class RecommendationBuilder {
  build(input: {
    context: EngineeringRecommendationInput;
    decisions: EngineeringDecisionMatrix;
    projectSummary: EngineeringProjectSummary;
    observations: EngineeringObservation[];
    strategies: SystemStrategyRecommendation[];
    alternatives: EngineeringAlternativeSolution[];
    risks: EngineeringRiskItem[];
    missingInformationChecklist: string[];
    missingInformationQuestions: MissingInformationQuestion[];
    overallConfidenceScore: number;
    uncertaintyStatement: string;
    engineeringSummary: EngineeringSummary;
    nextActions: string[];
  }): EngineeringRecommendationReport {
    const nowIso = new Date().toISOString();

    return {
      recommendationId: `rec-${Date.now().toString(36)}`,
      projectId: input.context.project.id,
      projectName: input.context.project.name,
      title: `Engineering Recommendation - ${input.context.project.name}`,
      inputContext: {
        documentsCount: input.context.documents.length,
        drawingsCount: input.context.drawings.length,
        previousRecommendationsCount: input.context.previousRecommendations.length,
      },
      sourceAnalysis: input.context.analysis,
      projectSummary: input.projectSummary,
      engineeringDecisions: input.decisions,
      engineeringObservations: input.observations,
      recommendedSystemStrategy: input.strategies,
      alternatives: input.alternatives,
      missingInformationQuestions: input.missingInformationQuestions,
      missingInformationChecklist: input.missingInformationChecklist,
      engineeringRiskAssessment: input.risks,
      overallConfidenceScore: input.overallConfidenceScore,
      uncertaintyStatement: input.uncertaintyStatement,
      engineeringSummary: input.engineeringSummary,
      nextActions: input.nextActions,
      generatedAt: nowIso,
    };
  }
}
