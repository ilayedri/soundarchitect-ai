export interface Recommendation {
  recommendationId: string;
  projectId: string;
  title: string;
  rationale: string;
  proposedProducts: Array<{
    productId: string;
    quantity: number;
    role: string;
  }>;
  compatibilityNotes: string[];
  estimatedCost?: {
    amount: number;
    currency: string;
  };
  createdAt: string;
}
