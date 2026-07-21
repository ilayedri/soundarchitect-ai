export interface BuildingAnalysis {
  projectId: string;
  buildingType?: string;
  totalAreaSqm?: number;
  ceilingHeightM?: number;
  acousticChallenges: string[];
  zoningNotes: string[];
  safetyConstraints: string[];
}
