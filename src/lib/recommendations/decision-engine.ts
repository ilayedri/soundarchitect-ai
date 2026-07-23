import type {
  DecisionReasoning,
  EngineeringDecisionMatrix,
  EngineeringRecommendationInput,
  EngineeringRiskLevel,
} from "@/lib/recommendations/types";

type DecisionSignals = {
  zoneCount: number;
  reflectiveSurfacesDetected: boolean;
  largeOrOpenSpaceDetected: boolean;
  outdoorIndicatorsDetected: boolean;
  publicAddressNeedDetected: boolean;
  speechCriticalUseDetected: boolean;
  missingInfoCount: number;
  acousticRiskCount: number;
  confidencePenalty: number;
  previousRecommendationCount: number;
};

function normalized(value: string) {
  return value.toLowerCase();
}

function includesAny(value: string, words: string[]) {
  const source = normalized(value);
  return words.some((word) => source.includes(word));
}

function parseAreaValue(estimatedArea: string) {
  const match = estimatedArea.match(/\d+(?:\.\d+)?/);
  if (!match) {
    return null;
  }

  const parsed = Number.parseFloat(match[0]);
  return Number.isFinite(parsed) ? parsed : null;
}

function clampConfidence(value: number) {
  if (value < 5) {
    return 5;
  }
  if (value > 98) {
    return 98;
  }
  return Math.round(value);
}

function decision<TValue>(params: {
  value: TValue;
  confidenceScore: number;
  reasoning: string[];
  evidence: string[];
  uncertainty?: string[];
}): DecisionReasoning<TValue> {
  return {
    value: params.value,
    confidenceScore: clampConfidence(params.confidenceScore),
    reasoning: params.reasoning,
    evidence: params.evidence,
    uncertainty: params.uncertainty ?? [],
  };
}

function inferComplexity(points: number): EngineeringRiskLevel {
  if (points >= 10) {
    return "High";
  }
  if (points >= 6) {
    return "Medium";
  }
  return "Low";
}

export class DecisionEngine {
  evaluate(input: EngineeringRecommendationInput): {
    decisions: EngineeringDecisionMatrix;
    signals: DecisionSignals;
  } {
    const { analysis, project, drawings, documents, previousRecommendations } = input;

    const areaValue = parseAreaValue(analysis.environment.estimatedArea);
    const purposeText = [analysis.environment.roomPurpose, project.buildingType ?? ""].join(" ");
    const openAreaText = analysis.environment.openAreas;
    const materialsText = [
      analysis.environment.glassSurfaces,
      analysis.materials.walls,
      analysis.materials.floor,
      analysis.materials.ceiling,
      analysis.environment.ceilingType,
    ].join(" ");

    const zoneCount = Math.max(1, analysis.recommendedSpeakerAreas.length || 1);
    const reflectiveSurfacesDetected = includesAny(materialsText, ["glass", "tile", "concrete", "stone", "metal", "hard"]);
    const largeOrOpenSpaceDetected =
      includesAny(openAreaText, ["open", "large", "atrium", "hall", "split", "long"]) || (areaValue !== null && areaValue >= 180);
    const outdoorIndicatorsDetected = includesAny([purposeText, openAreaText].join(" "), ["outdoor", "exterior", "terrace", "entrance", "patio"]);
    const publicAddressNeedDetected = includesAny(purposeText, [
      "public",
      "mall",
      "transport",
      "warehouse",
      "campus",
      "school",
      "hospital",
      "announcement",
    ]);
    const speechCriticalUseDetected = includesAny(purposeText, ["conference", "classroom", "meeting", "presentation", "court", "lecture"]);

    const acousticRiskCount =
      analysis.acoustics.acousticChallenges.length +
      analysis.acoustics.reverberationRisks.length +
      analysis.riskAssessment.acousticRisks.length;

    const missingInfoCount = Math.max(
      analysis.missingInformation.length,
      analysis.recommendedQuestions.questions.length,
    );

    const confidencePenalty = Math.min(28, missingInfoCount * 2 + (drawings.length === 0 ? 4 : 0) + (documents.length === 0 ? 3 : 0));
    const baseConfidence = analysis.confidence.percentage;

    const complexityPoints =
      acousticRiskCount * 2 +
      (zoneCount - 1) * 2 +
      (reflectiveSurfacesDetected ? 3 : 0) +
      (largeOrOpenSpaceDetected ? 2 : 0) +
      (missingInfoCount >= 4 ? 2 : 0);

    const acousticComplexity = inferComplexity(complexityPoints);

    const pagingRequired = publicAddressNeedDetected || includesAny(purposeText, ["evac", "emergency", "terminal"]);
    const backgroundMusicRequired = includesAny(purposeText, ["retail", "hospitality", "restaurant", "office", "lobby", "store"]);
    const voiceEvacuationRequired = pagingRequired && includesAny(purposeText, ["mall", "transport", "hospital", "campus", "school", "public"]);
    const networkAudioSuggested = zoneCount >= 3 || largeOrOpenSpaceDetected || drawings.length >= 2;
    const dspRequired = reflectiveSurfacesDetected || zoneCount > 1 || speechCriticalUseDetected || acousticRiskCount > 0;

    const architectureValue = [
      zoneCount > 1 ? "Multi-zone distributed audio" : "Single-zone distributed audio",
      networkAudioSuggested ? "network-ready backbone" : "amplifier-centric backbone",
      dspRequired ? "central DSP tuning" : "basic signal processing",
      pagingRequired ? "paging integration" : "no dedicated paging core",
    ].join(" with ");

    const coverageStrategyValue = zoneCount > 1
      ? "Define coverage per functional zone with independent level control and speech-priority routing."
      : "Uniform coverage in a single listening zone with speech intelligibility prioritization.";

    const estimatedInstallationComplexity = inferComplexity(
      complexityPoints +
      (drawings.length === 0 ? 1 : 0) +
      (documents.length === 0 ? 1 : 0) +
      (previousRecommendations.length > 0 ? 1 : 0),
    );

    const uncertainties = [
      ...(drawings.length === 0 ? ["No drawing metadata was provided; cable pathways and mounting constraints are less certain."] : []),
      ...(documents.length === 0 ? ["No document metadata was provided; standards/compliance constraints may be incomplete."] : []),
      ...analysis.uncertaintyNotes,
    ];

    const decisions: EngineeringDecisionMatrix = {
      projectType: decision({
        value: `${analysis.environment.buildingType} / ${analysis.environment.roomPurpose}`,
        confidenceScore: baseConfidence - Math.floor(confidencePenalty / 4),
        reasoning: [
          "Project type is inferred directly from analyzed environment and room purpose.",
        ],
        evidence: [analysis.environment.buildingType, analysis.environment.roomPurpose],
        uncertainty: uncertainties,
      }),
      acousticComplexity: decision({
        value: acousticComplexity,
        confidenceScore: baseConfidence - Math.floor(confidencePenalty / 2),
        reasoning: [
          "Complexity increases with acoustic risks, reverberation indications, and number of required listening zones.",
          reflectiveSurfacesDetected
            ? "Reflective materials were detected, increasing tuning effort."
            : "No strong reflective-material signal was detected.",
        ],
        evidence: [
          ...analysis.acoustics.acousticChallenges,
          ...analysis.acoustics.reverberationRisks,
          ...analysis.riskAssessment.acousticRisks,
        ].slice(0, 8),
        uncertainty: uncertainties,
      }),
      recommendedSystemArchitecture: decision({
        value: architectureValue,
        confidenceScore: baseConfidence - Math.floor(confidencePenalty / 2),
        reasoning: [
          "Architecture is selected from zoning needs, processing needs, and paging requirements.",
          networkAudioSuggested
            ? "Network-capable topology is suggested due to zone count/open-space indicators."
            : "A non-network-first backbone is sufficient with current indicators.",
        ],
        evidence: [
          `zones:${zoneCount}`,
          `pagingRequired:${String(pagingRequired)}`,
          `dspRequired:${String(dspRequired)}`,
        ],
        uncertainty: uncertainties,
      }),
      coverageStrategy: decision({
        value: coverageStrategyValue,
        confidenceScore: baseConfidence - Math.floor(confidencePenalty / 2),
        reasoning: [
          "Coverage strategy follows recommended speaker areas and open-space cues.",
          largeOrOpenSpaceDetected
            ? "Large/open-area signals require broader distribution and level consistency controls."
            : "Compact-area signals support simpler distribution.",
        ],
        evidence: [analysis.environment.openAreas, ...analysis.recommendedSpeakerAreas].slice(0, 8),
        uncertainty: uncertainties,
      }),
      numberOfAudioZones: decision({
        value: zoneCount,
        confidenceScore: baseConfidence - Math.floor(confidencePenalty / 3),
        reasoning: [
          "Zone count follows the AI-identified speaker areas and functional separation needs.",
        ],
        evidence: analysis.recommendedSpeakerAreas.length > 0 ? analysis.recommendedSpeakerAreas : [analysis.environment.roomPurpose],
        uncertainty: uncertainties,
      }),
      pagingRequired: decision({
        value: pagingRequired,
        confidenceScore: baseConfidence - Math.floor(confidencePenalty / 2),
        reasoning: [
          "Paging is recommended when operational/public announcements are likely in the project use-case.",
          pagingRequired
            ? "Use-case keywords indicate announcement workflow.": "Current use-case does not strongly indicate paging workflow.",
        ],
        evidence: [analysis.environment.roomPurpose, project.buildingType ?? ""],
        uncertainty: uncertainties,
      }),
      backgroundMusicRequired: decision({
        value: backgroundMusicRequired,
        confidenceScore: baseConfidence - Math.floor(confidencePenalty / 2),
        reasoning: [
          "Background music is recommended when ambience-focused commercial use is detected.",
        ],
        evidence: [analysis.environment.roomPurpose, project.buildingType ?? ""],
        uncertainty: uncertainties,
      }),
      outdoorAudioRequired: decision({
        value: outdoorIndicatorsDetected,
        confidenceScore: baseConfidence - Math.floor(confidencePenalty / 2),
        reasoning: [
          "Outdoor audio need is inferred from explicit exterior/open-area indicators.",
        ],
        evidence: [analysis.environment.openAreas, analysis.environment.roomPurpose],
        uncertainty: uncertainties,
      }),
      voiceEvacuationRequired: decision({
        value: voiceEvacuationRequired,
        confidenceScore: baseConfidence - Math.floor(confidencePenalty / 2),
        reasoning: [
          "Voice evacuation is suggested only when both public-address workflow and high public-occupancy context are indicated.",
        ],
        evidence: [analysis.environment.roomPurpose, project.buildingType ?? "", `paging:${String(pagingRequired)}`],
        uncertainty: uncertainties,
      }),
      networkAudioSuggested: decision({
        value: networkAudioSuggested,
        confidenceScore: baseConfidence - Math.floor(confidencePenalty / 2),
        reasoning: [
          "Network audio is suggested for scalable routing when zone count and distributed areas increase.",
        ],
        evidence: [
          `zones:${zoneCount}`,
          analysis.environment.openAreas,
          `drawings:${drawings.length}`,
        ],
        uncertainty: uncertainties,
      }),
      dspRequired: decision({
        value: dspRequired,
        confidenceScore: baseConfidence - Math.floor(confidencePenalty / 3),
        reasoning: [
          "DSP is recommended when multi-zone behavior, reflective surfaces, or intelligibility risks are detected.",
          reflectiveSurfacesDetected
            ? "Reflective surfaces indicate likely need for EQ and delay tuning."
            : "No strong reflective signal was found, but zoning and speech constraints may still require DSP.",
        ],
        evidence: [
          analysis.environment.glassSurfaces,
          analysis.materials.walls,
          analysis.materials.floor,
          ...analysis.acoustics.reverberationRisks,
        ].slice(0, 8),
        uncertainty: uncertainties,
      }),
      estimatedInstallationComplexity: decision({
        value: estimatedInstallationComplexity,
        confidenceScore: baseConfidence - Math.floor(confidencePenalty / 2),
        reasoning: [
          "Installation complexity combines acoustic complexity, site distribution, and information completeness.",
          drawings.length === 0 || documents.length === 0
            ? "Missing design metadata increases installation uncertainty."
            : "Available metadata reduces integration uncertainty.",
        ],
        evidence: [
          `acousticComplexity:${acousticComplexity}`,
          `zones:${zoneCount}`,
          `documents:${documents.length}`,
          `drawings:${drawings.length}`,
        ],
        uncertainty: uncertainties,
      }),
    };

    return {
      decisions,
      signals: {
        zoneCount,
        reflectiveSurfacesDetected,
        largeOrOpenSpaceDetected,
        outdoorIndicatorsDetected,
        publicAddressNeedDetected,
        speechCriticalUseDetected,
        missingInfoCount,
        acousticRiskCount,
        confidencePenalty,
        previousRecommendationCount: previousRecommendations.length,
      },
    };
  }
}
