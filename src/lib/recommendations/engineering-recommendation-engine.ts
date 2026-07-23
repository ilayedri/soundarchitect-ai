import { DecisionEngine } from "@/lib/recommendations/decision-engine";
import { ReasoningEngine } from "@/lib/recommendations/reasoning-engine";
import { RecommendationBuilder } from "@/lib/recommendations/recommendation-builder";
import { RiskEngine } from "@/lib/recommendations/risk-engine";
import type {
  EngineeringProjectSummary,
  EngineeringRecommendationInput,
  EngineeringRecommendationReport,
} from "@/lib/recommendations/types";

export class EngineeringRecommendationEngine {
  private readonly decisionEngine = new DecisionEngine();

  private readonly reasoningEngine = new ReasoningEngine();

  private readonly riskEngine = new RiskEngine();

  private readonly builder = new RecommendationBuilder();

  generate(input: EngineeringRecommendationInput): EngineeringRecommendationReport {
    const decisionResult = this.decisionEngine.evaluate(input);

    const riskResult = this.riskEngine.evaluate({
      context: input,
      decisions: decisionResult.decisions,
    });

    const reasoningResult = this.reasoningEngine.build({
      context: input,
      decisions: decisionResult.decisions,
      zoneCount: decisionResult.signals.zoneCount,
      reflectiveSurfacesDetected: decisionResult.signals.reflectiveSurfacesDetected,
      largeOrOpenSpaceDetected: decisionResult.signals.largeOrOpenSpaceDetected,
      publicAddressNeedDetected: decisionResult.signals.publicAddressNeedDetected,
    });

    const projectSummary: EngineeringProjectSummary = {
      buildingType: input.analysis.environment.buildingType,
      projectPurpose: input.analysis.environment.roomPurpose,
      estimatedArea: input.analysis.environment.estimatedArea,
      estimatedCeilingHeight: input.analysis.environment.ceilingHeight,
      acousticComplexity: decisionResult.decisions.acousticComplexity.value,
      confidenceScore: reasoningResult.overallConfidenceScore,
    };

    return this.builder.build({
      context: input,
      decisions: decisionResult.decisions,
      projectSummary,
      observations: reasoningResult.observations,
      strategies: reasoningResult.strategies,
      alternatives: reasoningResult.alternatives,
      risks: riskResult.risks,
      missingInformationChecklist: riskResult.missingInformationChecklist,
      missingInformationQuestions: riskResult.missingInformationQuestions,
      overallConfidenceScore: reasoningResult.overallConfidenceScore,
      uncertaintyStatement: reasoningResult.uncertaintyStatement,
      engineeringSummary: reasoningResult.summary,
      nextActions: reasoningResult.nextActions,
    });
  }
}
