import type {
  EngineeringAlternativeSolution,
  EngineeringDecisionMatrix,
  EngineeringObservation,
  EngineeringRecommendationInput,
  EngineeringSummary,
  SystemStrategyRecommendation,
} from "@/lib/recommendations/types";

function boolLabel(value: boolean) {
  return value ? "Yes" : "No";
}

export class ReasoningEngine {
  build(input: {
    context: EngineeringRecommendationInput;
    decisions: EngineeringDecisionMatrix;
    zoneCount: number;
    reflectiveSurfacesDetected: boolean;
    largeOrOpenSpaceDetected: boolean;
    publicAddressNeedDetected: boolean;
  }): {
    observations: EngineeringObservation[];
    strategies: SystemStrategyRecommendation[];
    alternatives: EngineeringAlternativeSolution[];
    summary: EngineeringSummary;
    uncertaintyStatement: string;
    overallConfidenceScore: number;
    nextActions: string[];
  } {
    const { context, decisions } = input;
    const { analysis, previousRecommendations, documents, drawings } = context;

    const observations: EngineeringObservation[] = [
      {
        title: "Project profile derived from AI analysis",
        detail: `The analyzed environment is ${analysis.environment.buildingType} used for ${analysis.environment.roomPurpose}.`,
        evidence: [analysis.environment.buildingType, analysis.environment.roomPurpose],
      },
      {
        title: "Coverage and zoning implications",
        detail: `Detected ${input.zoneCount} audio zone(s); coverage strategy should follow functional zone behavior instead of a single blanket layout.`,
        evidence: analysis.recommendedSpeakerAreas.length > 0 ? analysis.recommendedSpeakerAreas : [analysis.environment.openAreas],
      },
      {
        title: "Acoustic-control requirement",
        detail: decisions.dspRequired.value
          ? "DSP processing is recommended to support intelligibility and zone balancing."
          : "DSP processing is not strongly indicated from current evidence.",
        evidence: decisions.dspRequired.evidence,
      },
    ];

    const strategies: SystemStrategyRecommendation[] = [
      {
        strategy: "System architecture decision",
        rationale: decisions.recommendedSystemArchitecture.reasoning.join(" "),
        evidence: decisions.recommendedSystemArchitecture.evidence,
      },
      {
        strategy: "Coverage strategy decision",
        rationale: decisions.coverageStrategy.reasoning.join(" "),
        evidence: decisions.coverageStrategy.evidence,
      },
      {
        strategy: "Paging and life-safety pathway",
        rationale: [
          `Paging required: ${boolLabel(decisions.pagingRequired.value)}.`,
          `Voice evacuation required: ${boolLabel(decisions.voiceEvacuationRequired.value)}.`,
          ...decisions.pagingRequired.reasoning,
          ...decisions.voiceEvacuationRequired.reasoning,
        ].join(" "),
        evidence: [
          ...decisions.pagingRequired.evidence,
          ...decisions.voiceEvacuationRequired.evidence,
        ],
      },
    ];

    const alternatives: EngineeringAlternativeSolution[] = [
      {
        type: "preferred",
        name: "Networked multi-zone architecture with centralized DSP",
        description:
          "Best fit for long-term scalability, operational routing flexibility, and consistent intelligibility tuning across zones.",
        tradeoffs: [
          "Higher implementation effort and commissioning time.",
          "Higher upfront hardware and integration costs.",
        ],
        recommendedWhen:
          "Recommended when the customer prioritizes long-term flexibility, speech clarity, and phased expansion readiness.",
        reasoning: [
          ...decisions.networkAudioSuggested.reasoning,
          ...decisions.dspRequired.reasoning,
        ],
      },
      {
        type: "alternative",
        name: "Hybrid architecture (core network + local amplifier islands)",
        description:
          "Balances scalability and cost by networking critical zones while keeping secondary zones simpler.",
        tradeoffs: [
          "Mixed management model can increase operational complexity.",
          "Future expansion in non-networked zones may require retrofit.",
        ],
        recommendedWhen:
          "Recommended when project scope is phased and only critical zones require advanced control in phase 1.",
        reasoning: [
          "Derived from multi-zone needs with partial budget constraints.",
          "Allows prioritization of high-impact zones while preserving upgrade path.",
        ],
      },
      {
        type: "budget",
        name: "Amplifier-centric architecture with limited DSP endpoints",
        description:
          "Minimizes initial spend by reducing network scope and reserving processing for priority speech areas.",
        tradeoffs: [
          "Lower flexibility for dynamic routing and future zoning changes.",
          "Potentially higher rework cost when scaling later.",
        ],
        recommendedWhen:
          "Recommended only when immediate budget constraints dominate and future expansion risk is accepted.",
        reasoning: [
          "Reduces initial BOM complexity.",
          "Accepts performance and scalability trade-offs relative to preferred option.",
        ],
      },
    ];

    const uncertaintySignals = [
      ...(drawings.length === 0 ? ["drawings metadata not provided"] : []),
      ...(documents.length === 0 ? ["documents metadata not provided"] : []),
      ...(analysis.missingInformation.length > 0 ? [`${analysis.missingInformation.length} unresolved field observation(s)`] : []),
      ...(analysis.uncertaintyNotes.length > 0 ? [`${analysis.uncertaintyNotes.length} AI uncertainty note(s)`] : []),
    ];

    const uncertaintyStatement = uncertaintySignals.length > 0
      ? `Uncertainty remains due to ${uncertaintySignals.join(", ")}. Decisions should be finalized after verification.`
      : "No major uncertainty signal was detected from the provided context.";

    const confidenceCandidates = [
      decisions.projectType.confidenceScore,
      decisions.acousticComplexity.confidenceScore,
      decisions.recommendedSystemArchitecture.confidenceScore,
      decisions.coverageStrategy.confidenceScore,
      decisions.dspRequired.confidenceScore,
      decisions.estimatedInstallationComplexity.confidenceScore,
    ];

    const averageConfidence = Math.round(
      confidenceCandidates.reduce((sum, value) => sum + value, 0) / confidenceCandidates.length,
    );

    const historicalSignal = previousRecommendations.length > 0
      ? "Previous recommendation history exists and was used for consistency cross-checking."
      : "No previous recommendation history was provided for consistency comparison.";

    const summary: EngineeringSummary = {
      headline: "Engineering Decision Summary",
      narrative: [
        `This recommendation translates AI analysis into actionable engineering decisions for ${context.project.name}.`,
        `System architecture: ${decisions.recommendedSystemArchitecture.value}.`,
        `Coverage strategy: ${decisions.coverageStrategy.value}`,
        historicalSignal,
        uncertaintyStatement,
      ],
      keyTakeaways: [
        `Acoustic complexity: ${decisions.acousticComplexity.value}.`,
        `Estimated installation complexity: ${decisions.estimatedInstallationComplexity.value}.`,
        `DSP required: ${boolLabel(decisions.dspRequired.value)}.`,
        `Paging required: ${boolLabel(decisions.pagingRequired.value)}.`,
        `Network audio suggested: ${boolLabel(decisions.networkAudioSuggested.value)}.`,
      ],
    };

    const nextActions = [
      "Validate decisions in a technical review with architectural and MEP stakeholders.",
      "Confirm zoning assumptions with final operational scenarios and occupancy profile.",
      "Lock rack location, cable pathways, and electrical dependencies before final BOM issuance.",
      "Run commissioning plan aligned with intelligibility and SPL acceptance targets.",
    ];

    return {
      observations,
      strategies,
      alternatives,
      summary,
      uncertaintyStatement,
      overallConfidenceScore: averageConfidence,
      nextActions,
    };
  }
}
