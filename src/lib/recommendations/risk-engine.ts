import type {
  EngineeringDecisionMatrix,
  EngineeringRecommendationInput,
  EngineeringRiskItem,
  EngineeringRiskLevel,
  MissingInformationQuestion,
} from "@/lib/recommendations/types";

function classifyRiskLevel(value: string): EngineeringRiskLevel {
  const normalized = value.toLowerCase();

  if (
    normalized.includes("critical") ||
    normalized.includes("safety") ||
    normalized.includes("evac") ||
    normalized.includes("fire")
  ) {
    return "High";
  }

  if (
    normalized.includes("reverb") ||
    normalized.includes("echo") ||
    normalized.includes("noise") ||
    normalized.includes("coverage")
  ) {
    return "Medium";
  }

  return "Low";
}

function mergeUnique(values: string[]) {
  return Array.from(new Set(values.filter((value) => value.trim().length > 0)));
}

export class RiskEngine {
  evaluate(input: {
    context: EngineeringRecommendationInput;
    decisions: EngineeringDecisionMatrix;
  }): {
    risks: EngineeringRiskItem[];
    missingInformationChecklist: string[];
    missingInformationQuestions: MissingInformationQuestion[];
  } {
    const { context, decisions } = input;
    const { analysis } = context;

    const sourceRisks = mergeUnique([
      ...analysis.riskAssessment.acousticRisks,
      ...analysis.acoustics.reverberationRisks,
      ...analysis.acoustics.acousticChallenges,
    ]);

    const risks: EngineeringRiskItem[] = sourceRisks.map((riskText) => {
      const level = classifyRiskLevel(riskText);
      const impact =
        level === "High"
          ? "High probability of intelligibility failure or operational disruption if not mitigated."
          : level === "Medium"
            ? "May reduce coverage consistency or speech clarity in key listening zones."
            : "Localized impact expected, manageable with standard tuning and verification.";

      const mitigation =
        level === "High"
          ? "Perform focused site validation, apply DSP correction plan, and validate compliance targets before sign-off."
          : level === "Medium"
            ? "Adjust speaker placement and apply zone-level EQ/delay tuning during commissioning."
            : "Track during commissioning and close with acceptance measurements.";

      return {
        level,
        risk: riskText,
        impact,
        explanation: "Risk identified directly from AI analysis signals; no assumptions were added beyond provided context.",
        mitigation,
        evidence: [riskText],
      };
    });

    if (decisions.voiceEvacuationRequired.value) {
      risks.push({
        level: "High",
        risk: "Voice evacuation integration dependency",
        impact: "Life-safety messaging reliability may be compromised if integration and compliance are not validated.",
        explanation: "Voice evacuation need was inferred from project context and should be verified against local code requirements.",
        mitigation: "Validate local life-safety code requirements and coordinate early with certified fire/life-safety consultant.",
        evidence: decisions.voiceEvacuationRequired.evidence,
      });
    }

    const missingInformationChecklist = mergeUnique([
      ...analysis.missingInformation,
      ...(analysis.environment.ceilingType.trim() ? [] : ["Ceiling construction details are not available."]),
      "Electrical room location is not confirmed.",
      "Rack location and ventilation constraints are not confirmed.",
      "Maximum occupancy per zone is not confirmed.",
      "Cable pathways and conduit access are not confirmed.",
    ]);

    const missingInformationQuestions: MissingInformationQuestion[] = [
      {
        question: "What is the ceiling construction type and allowed mounting method in each listening zone?",
        reason: "Mounting constraints directly affect loudspeaker model selection and aiming strategy.",
        impact: "High",
        relatedDecisions: ["coverageStrategy", "recommendedSystemArchitecture", "estimatedInstallationComplexity"],
      },
      {
        question: "Where is the electrical room and what dedicated AV power capacity is available?",
        reason: "Power topology determines amplifier/rack layout and resilience planning.",
        impact: "High",
        relatedDecisions: ["recommendedSystemArchitecture", "estimatedInstallationComplexity"],
      },
      {
        question: "Where can the AV rack be installed, and what are its ventilation/noise constraints?",
        reason: "Rack placement controls cable topology, thermal safety, and maintenance access.",
        impact: "Medium",
        relatedDecisions: ["recommendedSystemArchitecture", "numberOfAudioZones", "estimatedInstallationComplexity"],
      },
      {
        question: "What is the maximum occupancy and speech-priority requirement per zone?",
        reason: "Occupancy density affects SPL targets, intelligibility criteria, and paging design.",
        impact: "High",
        relatedDecisions: ["pagingRequired", "voiceEvacuationRequired", "coverageStrategy"],
      },
      {
        question: "Are there outdoor exposure conditions (rain, UV, salt, wind) for any target area?",
        reason: "Environmental exposure determines IP rating and enclosure durability requirements.",
        impact: "Medium",
        relatedDecisions: ["outdoorAudioRequired", "recommendedSystemArchitecture"],
      },
    ];

    if (context.drawings.length > 0) {
      missingInformationQuestions.push({
        question: "Do the provided drawings reflect the latest revision, including final reflected ceiling and MEP conflicts?",
        reason: "Outdated drawing revision can invalidate routing and mounting assumptions.",
        impact: "Medium",
        relatedDecisions: ["coverageStrategy", "numberOfAudioZones", "estimatedInstallationComplexity"],
      });
    }

    return {
      risks,
      missingInformationChecklist,
      missingInformationQuestions,
    };
  }
}
