import type {
  Brand,
  KnowledgeIngestionRecord,
  Manufacturer,
  Product,
  ProductCategory,
  ProductCompatibility,
  ProductDocument,
  ProductImage,
} from "@/lib/product-knowledge/types";

export interface QueryPagination {
  limit?: number;
  offset?: number;
}

export interface BrandRepository {
  list(params?: QueryPagination): Promise<Brand[]>;
  getById(brandId: string): Promise<Brand | null>;
}

export interface ManufacturerRepository {
  list(params?: QueryPagination): Promise<Manufacturer[]>;
  getById(manufacturerId: string): Promise<Manufacturer | null>;
}

export interface ProductCategoryRepository {
  list(params?: QueryPagination): Promise<ProductCategory[]>;
  getById(categoryId: string): Promise<ProductCategory | null>;
}

export interface ProductRepository {
  list(params?: QueryPagination): Promise<Product[]>;
  getById(productId: string): Promise<Product | null>;
  listByIds(productIds: string[]): Promise<Product[]>;
}

export interface ProductDocumentRepository {
  listByProductId(productId: string): Promise<ProductDocument[]>;
}

export interface ProductImageRepository {
  listByProductId(productId: string): Promise<ProductImage[]>;
}

export interface ProductCompatibilityRepository {
  listBySourceProductId(productId: string): Promise<ProductCompatibility[]>;
  listByTargetProductId(productId: string): Promise<ProductCompatibility[]>;
}

export interface KnowledgeIngestionRepository {
  listIngestionHistory(params?: QueryPagination): Promise<KnowledgeIngestionRecord[]>;
}

export interface ProductKnowledgeRepositoryBundle {
  brands: BrandRepository;
  manufacturers: ManufacturerRepository;
  categories: ProductCategoryRepository;
  products: ProductRepository;
  documents: ProductDocumentRepository;
  images: ProductImageRepository;
  compatibility: ProductCompatibilityRepository;
  ingestion: KnowledgeIngestionRepository;
}
