import { notImplemented } from "@/ai/utils/not-implemented";

/**
 * Provides retrieval and grounding hooks for domain knowledge usage.
 */
export class KnowledgeEngine {
  /**
   * Retrieves relevant product and acoustic references for a project context.
   */
  async retrieveContext(projectId: string): Promise<string[]> {
    void projectId;
    return notImplemented("KnowledgeEngine.retrieveContext");
  }

  /**
   * Validates that generated recommendations are grounded in known references.
   */
  async validateGrounding(projectId: string): Promise<{
    valid: boolean;
    warnings: string[];
  }> {
    void projectId;
    return notImplemented("KnowledgeEngine.validateGrounding");
  }
}
