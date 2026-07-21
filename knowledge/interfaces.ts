export interface KnowledgeDocument {
  id: string;
  title: string;
  documentType: "datasheet" | "manual" | "application-note" | "compliance";
  relatedProductIds: string[];
  language: string;
  version: string;
  publishedAt?: string;
  updatedAt: string;
}

export interface KnowledgeIngestionRecord {
  source: "official-sirius-catalog";
  documentId: string;
  checksum?: string;
  ingestedAt: string;
}
