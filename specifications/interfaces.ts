export interface ProductSpecification {
  id: string;
  productId: string;
  key: string;
  value: string;
  unit?: string;
  source: "official-sirius-catalog";
  updatedAt: string;
}

export interface SpecificationSchema {
  key: string;
  label: string;
  valueType: "text" | "number" | "boolean" | "enum";
}
