export interface AudioRequirements {
  projectId: string;
  usageScenarios: string[];
  targetSPLDb?: number;
  coverageGoals: string[];
  speechIntelligibilityPriority?: "low" | "medium" | "high";
  musicFidelityPriority?: "low" | "medium" | "high";
}
