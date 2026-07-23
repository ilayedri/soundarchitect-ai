export { createAIProvider } from "@/lib/ai/provider";
export { OpenAIProvider } from "@/lib/ai/openai";
export { AgentManager } from "@/lib/ai/agents";
export { VISION_SYSTEM_PROMPT, buildVisionUserPrompt } from "@/lib/ai/prompts";
export { parseProjectAnalysis } from "@/lib/ai/parser";
export { analyzeProjectImagesWithProvider, askProjectCopilotWithProvider, mapAIErrorToHttp } from "@/lib/ai/analysis";
export type {
  AIProvider,
  AIProviderName,
  AIErrorCode,
  ProjectAnalysis,
  EnvironmentAnalysis,
  AcousticAnalysis,
  ExistingEquipment,
  RiskAssessment,
  RecommendedQuestions,
  ConfidenceScore,
  VisionAnalysisInput,
  AnalyzeImagesApiResponse,
  ProjectCopilotContext,
  ProjectCopilotRequest,
  ProjectCopilotResponse,
  ProjectCopilotMessage,
} from "@/lib/ai/types";
export type {
  AgentId,
  VisionAgentOutput,
  DocumentAgentOutput,
  DrawingAgentOutput,
  EngineeringAgentOutput,
  ProductAgentOutput,
  ReportAgentOutput,
  CopilotAgentOutput,
  EngineeringWorkflowOutput,
} from "@/lib/ai/agents";
