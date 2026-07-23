import type { AIProvider, ProjectAnalysis, ProjectCopilotRequest, ProjectFileMetadata, VisionAnalysisInput } from "@/lib/ai/types";
import type { EngineeringRecommendationReport } from "@/lib/recommendations";

export type AgentId =
  | "vision-agent"
  | "document-agent"
  | "drawing-agent"
  | "engineering-agent"
  | "product-agent"
  | "report-agent"
  | "copilot-agent";

export interface AgentProjectInfo {
  id: string;
  name: string;
  customer: string;
  buildingType?: string;
  status?: string;
  createdDate?: string;
}

export interface VisionAgentInput {
  projectId: string;
  provider?: AIProvider;
  images?: VisionAnalysisInput["images"];
  existingAnalysis?: ProjectAnalysis;
}

export interface VisionAgentOutput {
  analysis: ProjectAnalysis;
  environmentSummary: string[];
  visibleAvEquipment: string[];
  estimatedDimensions: {
    estimatedArea: string;
    ceilingHeight: string;
  };
  acousticChallenges: string[];
  uncertaintyNotes: string[];
}

export interface ParsedDocumentArtifact {
  fileName: string;
  technicalRequirements: string[];
  specifications: string[];
  customerRequirements: string[];
  unresolvedQuestions: string[];
}

export interface DocumentAgentInput {
  documents: Array<ProjectFileMetadata & { textContent?: string }>;
}

export interface DocumentAgentOutput {
  parsedDocuments: ParsedDocumentArtifact[];
  technicalRequirements: string[];
  specifications: string[];
  customerRequirements: string[];
  unresolvedQuestions: string[];
  uncertaintyNotes: string[];
}

export interface DrawingAgentInput {
  drawings: ProjectFileMetadata[];
  analysis: ProjectAnalysis;
}

export interface DrawingAgentOutput {
  estimatedZoneCount: number;
  estimatedCoverageStrategy: string;
  estimatedSpeakerCoverageAreas: string[];
  installationConstraints: string[];
  uncertaintyNotes: string[];
}

export interface EngineeringAgentInput {
  project: AgentProjectInfo;
  vision: VisionAgentOutput;
  document: DocumentAgentOutput;
  drawing: DrawingAgentOutput;
  previousRecommendations: EngineeringRecommendationReport[];
}

export interface EngineeringAgentOutput {
  recommendation: EngineeringRecommendationReport;
  engineeringConclusions: string[];
  systemStrategy: string[];
  reasoning: string[];
}

export interface ProductAgentInput {
  engineering: EngineeringAgentOutput;
}

export interface ProductAgentOutput {
  matchedProducts: Array<{
    productId: string;
    name: string;
    reason: string;
  }>;
  notes: string[];
}

export interface ReportAgentInput {
  project: AgentProjectInfo;
  engineering: EngineeringAgentOutput;
  products: ProductAgentOutput;
}

export interface ReportAgentOutput {
  executiveSummary: string[];
  customerReadySummary: string[];
  installationNotes: string[];
}

export interface CopilotAgentInput {
  provider: AIProvider;
  request: ProjectCopilotRequest;
}

export interface CopilotAgentOutput {
  answer: string;
  contextMemory: {
    projectId: string;
    rememberedItems: string[];
  };
}

export interface EngineeringWorkflowInput {
  project: AgentProjectInfo;
  analysis: ProjectAnalysis;
  documents: ProjectFileMetadata[];
  drawings: ProjectFileMetadata[];
  previousRecommendations: EngineeringRecommendationReport[];
}

export interface EngineeringWorkflowOutput {
  vision: VisionAgentOutput;
  document: DocumentAgentOutput;
  drawing: DrawingAgentOutput;
  engineering: EngineeringAgentOutput;
  products: ProductAgentOutput;
  report: ReportAgentOutput;
}
