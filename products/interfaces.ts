export interface SiriusProduct {
  id: string;
  sku: string;
  name: string;
  brandId: string;
  categoryId: string;
  specificationIds: string[];
  status: "draft" | "active" | "archived";
  createdAt: string;
  updatedAt: string;
}

export interface ProductImportEnvelope {
  source: "official-sirius-catalog";
  importedAt: string;
  checksum?: string;
}
