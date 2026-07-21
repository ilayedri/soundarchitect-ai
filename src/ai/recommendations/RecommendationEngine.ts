import type { Recommendation } from "@/ai/types";
import { notImplemented } from "@/ai/utils/not-implemented";

/**
 * Produces product and design recommendations based on analyzed project context.
 */
export class RecommendationEngine {
  /**
   * Matches available products against project requirements and constraints.
   */
  async matchProducts(projectId: string): Promise<Array<{ productId: string; score: number }>> {
    void projectId;
    return notImplemented("RecommendationEngine.matchProducts");
  }

  /**
   * Verifies compatibility across proposed components and site constraints.
   */
  async validateCompatibility(projectId: string): Promise<{
    compatible: boolean;
    issues: string[];
  }> {
    void projectId;
    return notImplemented("RecommendationEngine.validateCompatibility");
  }

  /**
   * Builds a final recommendation object for downstream reporting.
   */
  async generateRecommendation(projectId: string): Promise<Recommendation> {
    void projectId;
    return notImplemented("RecommendationEngine.generateRecommendation");
  }
}
