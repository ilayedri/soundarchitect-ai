export interface ProjectAnalysis {
  projectId: string;
  summary: string;
  confidenceScore: number;
  identifiedRisks: string[];
  missingInformation: string[];
  createdAt: string;
  updatedAt: string;
}
