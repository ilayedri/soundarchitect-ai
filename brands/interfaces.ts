export interface SiriusBrand {
  id: string;
  name: string;
  code: string;
  countryCode?: string;
  website?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BrandMapping {
  externalBrandCode: string;
  internalBrandId: string;
}
