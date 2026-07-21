export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  parentCategoryId?: string;
  level: number;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryPath {
  categoryId: string;
  path: string[];
}
