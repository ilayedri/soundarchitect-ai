import type { PromptTemplate } from "@/ai/prompts/prompt-types";

/**
 * Placeholder prompt templates for each AI workflow step.
 *
 * These templates are intentionally static and provider-agnostic.
 */
export const WORKFLOW_PROMPTS: Record<string, PromptTemplate> = {
  collect_project_information: {
    key: "collect_project_information",
    title: "Collect Project Information",
    intent: "Normalize all available project context before analysis.",
    template:
      "Summarize project context, customer goals, constraints, and known gaps from the provided structured input.",
  },
  analyze_images: {
    key: "analyze_images",
    title: "Analyze Images",
    intent: "Extract relevant visual and acoustic indicators from uploaded images.",
    template:
      "Review image-derived observations and list acoustic risks, speaker placement hints, and uncertain areas.",
  },
  analyze_building: {
    key: "analyze_building",
    title: "Analyze Building",
    intent: "Convert building geometry and usage constraints into planning guidance.",
    template:
      "Translate building properties into acoustic zones, coverage constraints, and deployment considerations.",
  },
  detect_missing_information: {
    key: "detect_missing_information",
    title: "Detect Missing Information",
    intent: "Find information gaps blocking reliable recommendations.",
    template:
      "List missing technical or operational inputs and explain why each one is required.",
  },
  ask_follow_up_questions: {
    key: "ask_follow_up_questions",
    title: "Ask Follow-up Questions",
    intent: "Generate concise clarification questions for unresolved requirements.",
    template:
      "Create prioritized follow-up questions with short justification for each.",
  },
  match_products: {
    key: "match_products",
    title: "Match Products",
    intent: "Map validated requirements to candidate products.",
    template:
      "Select candidate product sets that satisfy coverage, performance, and budget constraints.",
  },
  validate_compatibility: {
    key: "validate_compatibility",
    title: "Validate Compatibility",
    intent: "Verify that recommended products work together and fit site constraints.",
    template:
      "Check compatibility across components, control systems, power, and mounting constraints.",
  },
  generate_recommendation: {
    key: "generate_recommendation",
    title: "Generate Recommendation",
    intent: "Produce the final consultant-grade recommendation package.",
    template:
      "Create recommendation rationale, bill-of-material guidance, and trade-off notes.",
  },
  generate_report: {
    key: "generate_report",
    title: "Generate Report",
    intent: "Build a polished report outline from recommendation output.",
    template:
      "Generate report sections for executive summary, technical rationale, and implementation considerations.",
  },
  generate_installation_notes: {
    key: "generate_installation_notes",
    title: "Generate Installation Notes",
    intent: "Prepare concise implementation instructions for field teams.",
    template:
      "Create installation notes, sequencing guidance, and validation checkpoints for deployment.",
  },
};
