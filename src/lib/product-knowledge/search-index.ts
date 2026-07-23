import type { Product } from "@/lib/product-knowledge/types";

export interface SearchResult {
  productId: string;
  score: number;
}

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 1);
}

function productDocument(product: Product) {
  const values = [
    product.model,
    product.series ?? "",
    product.description,
    ...product.tags,
    product.specifications.speakerType ?? "",
    product.specifications.ipRating ?? "",
    ...Object.entries(product.specifications.custom).map(([key, value]) => `${key}:${String(value)}`),
  ];

  return values.join(" ");
}

export class ProductSearchIndex {
  private readonly tokenToProductIds = new Map<string, Set<string>>();
  private readonly productTokenBag = new Map<string, string[]>();

  build(products: Product[]) {
    this.tokenToProductIds.clear();
    this.productTokenBag.clear();

    for (const product of products) {
      const tokens = tokenize(productDocument(product));
      this.productTokenBag.set(product.id, tokens);

      for (const token of tokens) {
        if (!this.tokenToProductIds.has(token)) {
          this.tokenToProductIds.set(token, new Set<string>());
        }
        this.tokenToProductIds.get(token)?.add(product.id);
      }
    }
  }

  search(query: string): SearchResult[] {
    const queryTokens = tokenize(query);
    if (queryTokens.length === 0) {
      return [];
    }

    const scores = new Map<string, number>();

    for (const token of queryTokens) {
      const hits = this.tokenToProductIds.get(token);
      if (!hits) {
        continue;
      }

      for (const productId of hits) {
        const bag = this.productTokenBag.get(productId) ?? [];
        const exactMatches = bag.filter((item) => item === token).length;
        const partialMatches = bag.filter((item) => item.startsWith(token)).length;
        const current = scores.get(productId) ?? 0;

        // Score exact matches higher, but still keep partial prefix matches for faster UX.
        scores.set(productId, current + exactMatches * 4 + partialMatches * 2);
      }
    }

    return Array.from(scores.entries())
      .map(([productId, score]) => ({ productId, score }))
      .sort((a, b) => b.score - a.score);
  }
}
