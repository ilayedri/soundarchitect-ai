import type { ProjectAnalysis } from "@/lib/ai/types";
import type { ProjectFileMetadata } from "@/lib/ai/types";

export type EngineeringRiskLevel = "Low" | "Medium" | "High";

export type EngineeringDecisionKey =
  | "projectType"
  | "acousticComplexity"
  | "recommendedSystemArchitecture"
  | "coverageStrategy"
  | "numberOfAudioZones"
  | "pagingRequired"
  | "backgroundMusicRequired"
  | "outdoorAudioRequired"
  | "voiceEvacuationRequired"
  | "networkAudioSuggested"
  | "dspRequired"
  | "estimatedInstallationComplexity";

export interface DecisionReasoning<TValue> {
  value: TValue;
  confidenceScore: number;
  reasoning: string[];
  evidence: string[];
  uncertainty: string[];
}

export interface EngineeringDecisionMatrix {
  projectType: DecisionReasoning<string>;
  acousticComplexity: DecisionReasoning<EngineeringRiskLevel>;
  recommendedSystemArchitecture: DecisionReasoning<string>;
  coverageStrategy: DecisionReasoning<string>;
  numberOfAudioZones: DecisionReasoning<number>;
  pagingRequired: DecisionReasoning<boolean>;
  backgroundMusicRequired: DecisionReasoning<boolean>;
  outdoorAudioRequired: DecisionReasoning<boolean>;
  voiceEvacuationRequired: DecisionReasoning<boolean>;
  networkAudioSuggested: DecisionReasoning<boolean>;
  dspRequired: DecisionReasoning<boolean>;
  estimatedInstallationComplexity: DecisionReasoning<EngineeringRiskLevel>;
}

export interface EngineeringAlternativeSolution {
  type: "preferred" | "alternative" | "budget";
  name: string;
  description: string;
  tradeoffs: string[];
  recommendedWhen: string;
  reasoning: string[];
}

export interface MissingInformationQuestion {
  question: string;
  reason: string;
  impact: EngineeringRiskLevel;
  relatedDecisions: EngineeringDecisionKey[];
}

export interface EngineeringSummary {
  headline: string;
  narrative: string[];
  keyTakeaways: string[];
}

export interface EngineeringRecommendationInput {
  project: {
    id: string;
    name: string;
    customer: string;
    buildingType?: string;
    status?: string;
    createdDate?: string;
  };
  analysis: ProjectAnalysis;
  documents: ProjectFileMetadata[];
  drawings: ProjectFileMetadata[];
  previousRecommendations: EngineeringRecommendationReport[];
}

export interface EngineeringProjectSummary {
  buildingType: string;
  projectPurpose: string;
  estimatedArea: string;
  estimatedCeilingHeight: string;
  acousticComplexity: EngineeringRiskLevel;
  confidenceScore: number;
}

export interface EngineeringObservation {
  title: string;
  detail: string;
  evidence: string[];
}

export interface SystemStrategyRecommendation {
  strategy: string;
  rationale: string;
  evidence: string[];
}

export interface EngineeringRiskItem {
  level: EngineeringRiskLevel;
  risk: string;
  impact: string;
  explanation: string;
  mitigation: string;
  evidence: string[];
}

export interface EngineeringRecommendationReport {
  recommendationId: string;
  projectId: string;
  projectName: string;
  title: string;
  inputContext: {
    documentsCount: number;
    drawingsCount: number;
    previousRecommendationsCount: number;
  };
  sourceAnalysis: ProjectAnalysis;
  projectSummary: EngineeringProjectSummary;
  engineeringDecisions: EngineeringDecisionMatrix;
  engineeringObservations: EngineeringObservation[];
  recommendedSystemStrategy: SystemStrategyRecommendation[];
  alternatives: EngineeringAlternativeSolution[];
  missingInformationQuestions: MissingInformationQuestion[];
  missingInformationChecklist: string[];
  engineeringRiskAssessment: EngineeringRiskItem[];
  overallConfidenceScore: number;
  uncertaintyStatement: string;
  engineeringSummary: EngineeringSummary;
  nextActions: string[];
  generatedAt: string;
}
