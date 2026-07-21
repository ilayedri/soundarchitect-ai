export type AIWorkflowStepId =
  | "collect_project_information"
  | "analyze_images"
  | "analyze_building"
  | "detect_missing_information"
  | "ask_follow_up_questions"
  | "match_products"
  | "validate_compatibility"
  | "generate_recommendation"
  | "generate_report"
  | "generate_installation_notes";

export interface AIWorkflowStep {
  id: AIWorkflowStepId;
  order: number;
  title: string;
  description: string;
  dependsOn: AIWorkflowStepId[];
  promptKey: string;
}

export interface AIWorkflowDefinition {
  id: "soundarchitect-main-workflow";
  version: "1.0.0";
  steps: AIWorkflowStep[];
}
