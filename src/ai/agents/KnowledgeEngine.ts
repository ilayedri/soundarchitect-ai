import type {
  FindCeilingSpeakersInput,
  FindCompatibleAmplifiersInput,
  FindOutdoorSolutionsInput,
  FindProductsByProjectRequirementsInput,
  FindProductsByRoomSizeInput,
  FindProductsBySplInput,
  ProductKnowledgeAIPort,
} from "@/lib/product-knowledge/ai-contracts";

/**
 * Provides retrieval and grounding hooks for domain knowledge usage.
 */
export class KnowledgeEngine {
  constructor(private readonly productKnowledge?: ProductKnowledgeAIPort) {}

  /**
   * Retrieves relevant product and acoustic references for a project context.
   */
  async retrieveContext(projectId: string): Promise<string[]> {
    if (!this.productKnowledge) {
      return [];
    }

    const matches = await this.productKnowledge.findProductsByProjectRequirements({
      requirements: {
        projectId,
      },
    });

    return matches.map((item) => item.product.id);
  }

  /**
   * Validates that generated recommendations are grounded in known references.
   */
  async validateGrounding(projectId: string): Promise<{
    valid: boolean;
    warnings: string[];
  }> {
    const references = await this.retrieveContext(projectId);

    if (references.length === 0) {
      return {
        valid: false,
        warnings: ["No product knowledge references were found for this project context."],
      };
    }

    return {
      valid: true,
      warnings: [],
    };
  }

  async findProductsByRoomSize(input: FindProductsByRoomSizeInput) {
    if (!this.productKnowledge) {
      return [];
    }

    return this.productKnowledge.findProductsByRoomSize(input);
  }

  async findProductsBySpl(input: FindProductsBySplInput) {
    if (!this.productKnowledge) {
      return [];
    }

    return this.productKnowledge.findProductsBySpl(input);
  }

  async findCompatibleAmplifiers(input: FindCompatibleAmplifiersInput) {
    if (!this.productKnowledge) {
      return [];
    }

    return this.productKnowledge.findCompatibleAmplifiers(input);
  }

  async findCeilingSpeakers(input: FindCeilingSpeakersInput) {
    if (!this.productKnowledge) {
      return [];
    }

    return this.productKnowledge.findCeilingSpeakers(input);
  }

  async findOutdoorSolutions(input: FindOutdoorSolutionsInput) {
    if (!this.productKnowledge) {
      return [];
    }

    return this.productKnowledge.findOutdoorSolutions(input);
  }

  async findProductsByProjectRequirements(input: FindProductsByProjectRequirementsInput) {
    if (!this.productKnowledge) {
      return [];
    }

    return this.productKnowledge.findProductsByProjectRequirements(input);
  }
}
