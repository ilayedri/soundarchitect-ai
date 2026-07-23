export type KnowledgeEntityStatus = "draft" | "active" | "archived" | "deprecated";

export interface Brand {
  id: string;
  name: string;
  code: string;
  website?: string;
  countryCode?: string;
  status: KnowledgeEntityStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Manufacturer {
  id: string;
  name: string;
  code: string;
  brandIds: string[];
  website?: string;
  countryCode?: string;
  status: KnowledgeEntityStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  parentCategoryId?: string;
  level: number;
  status: KnowledgeEntityStatus;
  createdAt: string;
  updatedAt: string;
}

export type MountingOption =
  | "ceiling"
  | "wall"
  | "surface"
  | "pendant"
  | "pole"
  | "in-wall"
  | "in-ceiling"
  | "desktop"
  | "rack"
  | "portable"
  | "other";

export type ProductPlacement = "indoor" | "outdoor" | "both";

export interface NumericRange {
  min?: number;
  max?: number;
  unit?: string;
}

export interface FrequencyResponse {
  minHz?: number;
  maxHz?: number;
  toleranceDb?: number;
}

export interface ProductSpecifications {
  powerWatts?: NumericRange;
  coverageDegreesHorizontal?: NumericRange;
  coverageDegreesVertical?: NumericRange;
  frequencyResponse?: FrequencyResponse;
  sensitivityDb?: NumericRange;
  impedanceOhms?: NumericRange;
  voltageTap?: Array<"70V" | "100V" | "low-z">;
  speakerType?: "ceiling" | "wall" | "column" | "subwoofer" | "horn" | "line-array" | "other";
  mountingOptions?: MountingOption[];
  indoorOutdoor?: ProductPlacement;
  ipRating?: string;
  connections?: string[];
  dimensionsMm?: {
    width?: number;
    height?: number;
    depth?: number;
    diameter?: number;
  };
  weightKg?: number;
  custom: Record<string, string | number | boolean | null>;
}

export interface ProductImage {
  id: string;
  productId: string;
  url: string;
  title?: string;
  alt?: string;
  width?: number;
  height?: number;
  sortOrder: number;
  updatedAt: string;
}

export type ProductDocumentType = "manual" | "datasheet" | "brochure" | "compliance" | "application-note";

export interface ProductDocument {
  id: string;
  productId: string;
  type: ProductDocumentType;
  language: string;
  title: string;
  url: string;
  fileName?: string;
  version?: string;
  checksum?: string;
  publishedAt?: string;
  updatedAt: string;
}

export type CompatibilityRelationType =
  | "compatible-amplifier"
  | "compatible-dsp"
  | "compatible-accessory"
  | "compatible-mount"
  | "replacement"
  | "bundle";

export interface ProductCompatibility {
  id: string;
  sourceProductId: string;
  targetProductId: string;
  relationType: CompatibilityRelationType;
  confidence: "confirmed" | "probable" | "experimental";
  notes?: string;
  sourceDocumentId?: string;
  status: KnowledgeEntityStatus;
  updatedAt: string;
}

export interface Product {
  id: string;
  manufacturerId: string;
  brandId: string;
  categoryId: string;
  series?: string;
  model: string;
  description: string;
  tags: string[];
  status: KnowledgeEntityStatus;
  specifications: ProductSpecifications;
  createdAt: string;
  updatedAt: string;
}

export interface KnowledgeIngestionRecord {
  id: string;
  sourceType: "csv" | "excel" | "pdf" | "api";
  sourceName: string;
  sourceVersion?: string;
  checksum?: string;
  importedBy?: string;
  importedAt: string;
  stats?: {
    brands?: number;
    manufacturers?: number;
    categories?: number;
    products?: number;
    specifications?: number;
    documents?: number;
    images?: number;
    compatibilities?: number;
  };
}
