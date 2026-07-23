export type AIProviderName = "openai" | "anthropic" | "google-gemini" | "azure-openai";

export interface EnvironmentAnalysis {
  buildingType: string;
  roomPurpose: string;
  estimatedArea: string;
  ceilingHeight: string;
  ceilingType: string;
  glassSurfaces: string;
  lighting: string;
  openAreas: string;
}

export interface MaterialsAnalysis {
  walls: string;
  floor: string;
  ceiling: string;
}

export interface ExistingEquipment {
  speakers: string[];
  displays: string[];
  microphones: string[];
  avRack: string[];
  cabling: string[];
}

export interface RiskAssessment {
  acousticRisks: string[];
}

export interface AcousticAnalysis {
  acousticChallenges: string[];
  reverberationRisks: string[];
}

export interface ConfidenceScore {
  percentage: number;
}

export interface RecommendedQuestions {
  questions: string[];
}

export interface ProjectAnalysis {
  environment: EnvironmentAnalysis;
  materials: MaterialsAnalysis;
  existingEquipment: ExistingEquipment;
  acoustics: AcousticAnalysis;
  riskAssessment: RiskAssessment;
  recommendedSpeakerAreas: string[];
  missingInformation: string[];
  recommendedQuestions: RecommendedQuestions;
  uncertaintyNotes: string[];
  confidence: ConfidenceScore;
}

export interface VisionAnalysisInput {
  projectId: string;
  images: Array<{
    mimeType: string;
    dataUrl: string;
  }>;
}

export type AIErrorCode =
  | "INVALID_API_KEY"
  | "RATE_LIMIT"
  | "NETWORK_ERROR"
  | "INVALID_IMAGE"
  | "TIMEOUT"
  | "INVALID_RESPONSE"
  | "UNSUPPORTED_PROVIDER"
  | "UNKNOWN";

export class AIProviderError extends Error {
  readonly code: AIErrorCode;

  constructor(code: AIErrorCode, message: string) {
    super(message);
    this.name = "AIProviderError";
    this.code = code;
  }
}

export interface AIProvider {
  readonly name: AIProviderName;
  analyzeProjectImages(input: VisionAnalysisInput): Promise<ProjectAnalysis>;
  askProjectCopilot(input: ProjectCopilotRequest): Promise<ProjectCopilotResponse>;
}

export interface AnalyzeImagesApiResponse {
  analysis?: ProjectAnalysis;
  error?: string;
  errorCode?: AIErrorCode;
}

export interface ProjectFileMetadata {
  name: string;
  size?: number;
  type?: string;
  uploadedAt?: string;
}

export interface ProjectCopilotCapability {
  id: "generate_report" | "generate_bill_of_materials" | "compare_products" | "explain_recommendations";
  label: string;
  available: boolean;
}

export interface ProjectCopilotContext {
  project: {
    id: string;
    name: string;
    customer: string;
    buildingType?: string;
    status?: string;
    createdDate?: string;
  };
  aiImageAnalysis?: ProjectAnalysis | null;
  documents: ProjectFileMetadata[];
  drawings: ProjectFileMetadata[];
  futureRecommendations?: string[];
  capabilities?: ProjectCopilotCapability[];
}

export interface ProjectCopilotMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ProjectCopilotRequest {
  projectId: string;
  message: string;
  context: ProjectCopilotContext;
  history: ProjectCopilotMessage[];
}

export interface ProjectCopilotResponse {
  answer: string;
}
