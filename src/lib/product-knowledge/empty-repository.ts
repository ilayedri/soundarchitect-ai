import type { ProductKnowledgeRepositoryBundle } from "@/lib/product-knowledge/repositories";

export function createEmptyProductKnowledgeRepositories(): ProductKnowledgeRepositoryBundle {
  return {
    brands: {
      async list() {
        return [];
      },
      async getById() {
        return null;
      },
    },
    manufacturers: {
      async list() {
        return [];
      },
      async getById() {
        return null;
      },
    },
    categories: {
      async list() {
        return [];
      },
      async getById() {
        return null;
      },
    },
    products: {
      async list() {
        return [];
      },
      async getById() {
        return null;
      },
      async listByIds() {
        return [];
      },
    },
    documents: {
      async listByProductId() {
        return [];
      },
    },
    images: {
      async listByProductId() {
        return [];
      },
    },
    compatibility: {
      async listBySourceProductId() {
        return [];
      },
      async listByTargetProductId() {
        return [];
      },
    },
    ingestion: {
      async listIngestionHistory() {
        return [];
      },
    },
  };
}
