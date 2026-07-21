import type {
  AudioRequirements,
  BuildingAnalysis,
  CustomerRequirements,
  ProjectAnalysis,
} from "@/ai/types";
import { notImplemented } from "@/ai/utils/not-implemented";

/**
 * Orchestrates high-level project analysis from structured inputs.
 *
 * This class is intentionally provider-agnostic and contains no AI vendor calls.
 */
export class AnalysisEngine {
  /**
   * Aggregates all known project context and returns a normalized analysis snapshot.
   */
  async analyzeProjectContext(input: {
    projectId: string;
    customerRequirements: CustomerRequirements;
    buildingAnalysis?: BuildingAnalysis;
    audioRequirements?: AudioRequirements;
  }): Promise<ProjectAnalysis> {
    void input;
    return notImplemented("AnalysisEngine.analyzeProjectContext");
  }

  /**
   * Validates whether the collected project context is sufficient for recommendations.
   */
  async detectMissingInformation(projectId: string): Promise<string[]> {
    void projectId;
    return notImplemented("AnalysisEngine.detectMissingInformation");
  }
}
