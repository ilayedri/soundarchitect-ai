import type { ProductFilters } from "@/lib/product-knowledge/filters";
import type { Product, ProductCompatibility } from "@/lib/product-knowledge/types";

export interface ProductMatch {
  product: Product;
  score: number;
  reasons: string[];
}

export interface FindProductsByRoomSizeInput {
  areaSqm: number;
  ceilingHeightMeters?: number;
  indoorOutdoor?: "indoor" | "outdoor" | "both";
  categoryHint?: string;
}

export interface FindProductsBySplInput {
  targetSplDb: number;
  listeningDistanceMeters?: number;
  roomType?: string;
}

export interface FindCompatibleAmplifiersInput {
  speakerProductId: string;
}

export interface FindCeilingSpeakersInput {
  filters?: ProductFilters;
}

export interface FindOutdoorSolutionsInput {
  minIpRating?: string;
  filters?: ProductFilters;
}

export interface FindProductsByProjectRequirementsInput {
  requirements: Record<string, string | number | boolean | string[]>;
  filters?: ProductFilters;
}

export interface ProductKnowledgeAIPort {
  findProductsByRoomSize(input: FindProductsByRoomSizeInput): Promise<ProductMatch[]>;
  findProductsBySpl(input: FindProductsBySplInput): Promise<ProductMatch[]>;
  findCompatibleAmplifiers(input: FindCompatibleAmplifiersInput): Promise<Array<{ product: Product; relation: ProductCompatibility }>>;
  findCeilingSpeakers(input: FindCeilingSpeakersInput): Promise<ProductMatch[]>;
  findOutdoorSolutions(input: FindOutdoorSolutionsInput): Promise<ProductMatch[]>;
  findProductsByProjectRequirements(input: FindProductsByProjectRequirementsInput): Promise<ProductMatch[]>;
}
