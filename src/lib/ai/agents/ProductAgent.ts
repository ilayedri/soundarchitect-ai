import type { Agent } from "@/lib/ai/agents/base";
import type { ProductAgentInput, ProductAgentOutput } from "@/lib/ai/agents/types";

export class ProductAgent implements Agent<ProductAgentInput, ProductAgentOutput> {
  readonly id = "product-agent";

  execute(_input: ProductAgentInput): ProductAgentOutput {
    return {
      matchedProducts: [],
      notes: [
        "Product database integration is not connected yet.",
        "No products were invented. ProductAgent returned zero matches by design.",
      ],
    };
  }
}
