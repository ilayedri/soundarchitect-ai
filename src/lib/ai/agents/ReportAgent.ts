import type { Agent } from "@/lib/ai/agents/base";
import type { ReportAgentInput, ReportAgentOutput } from "@/lib/ai/agents/types";

export class ReportAgent implements Agent<ReportAgentInput, ReportAgentOutput> {
  readonly id = "report-agent";

  execute(input: ReportAgentInput): ReportAgentOutput {
    const recommendation = input.engineering.recommendation;

    const executiveSummary = [
      `Project: ${input.project.name}`,
      `Customer: ${input.project.customer}`,
      `Acoustic complexity: ${recommendation.engineeringDecisions.acousticComplexity.value}`,
      `System architecture: ${recommendation.engineeringDecisions.recommendedSystemArchitecture.value}`,
      `Overall confidence: ${recommendation.overallConfidenceScore}%`,
    ];

    const customerReadySummary = [
      ...recommendation.engineeringSummary.narrative,
      "Preferred, alternative, and budget-oriented options are included with explicit trade-offs.",
      ...input.products.notes,
    ];

    const installationNotes = [
      ...recommendation.nextActions,
      ...recommendation.engineeringRiskAssessment.map((risk) => `${risk.level} risk mitigation: ${risk.mitigation}`),
    ];

    return {
      executiveSummary,
      customerReadySummary,
      installationNotes,
    };
  }
}
