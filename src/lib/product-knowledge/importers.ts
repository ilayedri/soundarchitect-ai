import type { ProductKnowledgeRepositoryBundle } from "@/lib/product-knowledge/repositories";
import type { KnowledgeIngestionRecord } from "@/lib/product-knowledge/types";

export type ImportSourceType = "csv" | "excel" | "pdf" | "api";

export interface ImportSourceFile {
  fileName: string;
  mimeType: string;
  content: ArrayBuffer;
}

export interface ImportSourceApi {
  endpoint: string;
  token?: string;
  headers?: Record<string, string>;
}

export interface ProductKnowledgeImportRequest {
  sourceType: ImportSourceType;
  sourceName: string;
  sourceVersion?: string;
  files?: ImportSourceFile[];
  api?: ImportSourceApi;
  dryRun?: boolean;
  initiatedBy?: string;
}

export interface ProductKnowledgeImportStats {
  brands: number;
  manufacturers: number;
  categories: number;
  products: number;
  specifications: number;
  documents: number;
  images: number;
  compatibilities: number;
}

export interface ProductKnowledgeImportResult {
  ingestionRecord: KnowledgeIngestionRecord;
  stats: ProductKnowledgeImportStats;
  warnings: string[];
}

export interface ProductKnowledgeImporter {
  readonly sourceType: ImportSourceType;
  importCatalog(
    request: ProductKnowledgeImportRequest,
    repositories: ProductKnowledgeRepositoryBundle,
  ): Promise<ProductKnowledgeImportResult>;
}

export interface ProductKnowledgeImportRegistry {
  getImporter(sourceType: ImportSourceType): ProductKnowledgeImporter;
}
