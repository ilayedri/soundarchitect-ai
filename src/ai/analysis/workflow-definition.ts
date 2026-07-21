import type { AIWorkflowDefinition } from "@/ai/types/workflow";

/**
 * Canonical workflow definition for future AI orchestration.
 *
 * The sequence mirrors the business-approved flow and is provider-agnostic.
 */
export const SOUNDARCHITECT_AI_WORKFLOW: AIWorkflowDefinition = {
  id: "soundarchitect-main-workflow",
  version: "1.0.0",
  steps: [
    {
      id: "collect_project_information",
      order: 1,
      title: "Collect Project Information",
      description: "Collect and normalize project context from form inputs and metadata.",
      dependsOn: [],
      promptKey: "collect_project_information",
    },
    {
      id: "analyze_images",
      order: 2,
      title: "Analyze Images",
      description: "Inspect uploaded site photos and extract acoustic environment observations.",
      dependsOn: ["collect_project_information"],
      promptKey: "analyze_images",
    },
    {
      id: "analyze_building",
      order: 3,
      title: "Analyze Building",
      description: "Derive building constraints and planning zones from available context.",
      dependsOn: ["collect_project_information", "analyze_images"],
      promptKey: "analyze_building",
    },
    {
      id: "detect_missing_information",
      order: 4,
      title: "Detect Missing Information",
      description: "Identify data gaps that block high-confidence recommendations.",
      dependsOn: ["analyze_building"],
      promptKey: "detect_missing_information",
    },
    {
      id: "ask_follow_up_questions",
      order: 5,
      title: "Ask Follow-up Questions",
      description: "Generate concise follow-up questions for unresolved project details.",
      dependsOn: ["detect_missing_information"],
      promptKey: "ask_follow_up_questions",
    },
    {
      id: "match_products",
      order: 6,
      title: "Match Products",
      description: "Map validated requirements to suitable products and alternatives.",
      dependsOn: ["ask_follow_up_questions"],
      promptKey: "match_products",
    },
    {
      id: "validate_compatibility",
      order: 7,
      title: "Validate Compatibility",
      description: "Check interoperability and deployment compatibility across selected products.",
      dependsOn: ["match_products"],
      promptKey: "validate_compatibility",
    },
    {
      id: "generate_recommendation",
      order: 8,
      title: "Generate Recommendation",
      description: "Build a complete technical recommendation package with rationale.",
      dependsOn: ["validate_compatibility"],
      promptKey: "generate_recommendation",
    },
    {
      id: "generate_report",
      order: 9,
      title: "Generate Report",
      description: "Prepare customer-facing report sections from approved recommendation outputs.",
      dependsOn: ["generate_recommendation"],
      promptKey: "generate_report",
    },
    {
      id: "generate_installation_notes",
      order: 10,
      title: "Generate Installation Notes",
      description: "Create field-ready installation notes for implementation teams.",
      dependsOn: ["generate_report"],
      promptKey: "generate_installation_notes",
    },
  ],
};
