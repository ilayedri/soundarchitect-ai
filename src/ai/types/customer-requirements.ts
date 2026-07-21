export interface CustomerRequirements {
  customerId?: string;
  projectId: string;
  goals: string[];
  constraints: string[];
  budgetRange?: {
    min?: number;
    max?: number;
    currency?: string;
  };
  preferences: string[];
  notes?: string;
}
