import type {
  FindCeilingSpeakersInput,
  FindCompatibleAmplifiersInput,
  FindOutdoorSolutionsInput,
  FindProductsByProjectRequirementsInput,
  FindProductsByRoomSizeInput,
  FindProductsBySplInput,
  ProductKnowledgeAIPort,
  ProductMatch,
} from "@/lib/product-knowledge/ai-contracts";
import { matchesProductFilters, type ProductFilters } from "@/lib/product-knowledge/filters";
import { ProductSearchIndex } from "@/lib/product-knowledge/search-index";
import type { ProductKnowledgeRepositoryBundle, QueryPagination } from "@/lib/product-knowledge/repositories";
import type { Product, ProductCompatibility } from "@/lib/product-knowledge/types";

export interface ProductSearchRequest {
  query?: string;
  filters?: ProductFilters;
  pagination?: QueryPagination;
}

export interface ProductSearchResponse {
  items: Product[];
  total: number;
}

export class ProductKnowledgeEngine implements ProductKnowledgeAIPort {
  private readonly searchIndex = new ProductSearchIndex();

  constructor(private readonly repositories: ProductKnowledgeRepositoryBundle) {}

  private async loadActiveProducts() {
    const products = await this.repositories.products.list();
    return products.filter((product) => product.status === "active");
  }

  private paginate<T>(items: T[], pagination?: QueryPagination): T[] {
    const offset = pagination?.offset ?? 0;
    const limit = pagination?.limit;

    if (limit === undefined) {
      return items.slice(offset);
    }

    return items.slice(offset, offset + limit);
  }

  async searchProducts(request: ProductSearchRequest): Promise<ProductSearchResponse> {
    const products = await this.loadActiveProducts();
    const filtered = products.filter((product) => matchesProductFilters(product, request.filters));

    if (!request.query || request.query.trim().length === 0) {
      return {
        total: filtered.length,
        items: this.paginate(filtered, request.pagination),
      };
    }

    this.searchIndex.build(filtered);

    const ranked = this.searchIndex.search(request.query);
    const byId = new Map(filtered.map((item) => [item.id, item]));

    const ordered = ranked
      .map((hit) => byId.get(hit.productId))
      .filter((item): item is Product => Boolean(item));

    return {
      total: ordered.length,
      items: this.paginate(ordered, request.pagination),
    };
  }

  async getProductGraph(productId: string) {
    const [product, documents, images, outgoing, incoming] = await Promise.all([
      this.repositories.products.getById(productId),
      this.repositories.documents.listByProductId(productId),
      this.repositories.images.listByProductId(productId),
      this.repositories.compatibility.listBySourceProductId(productId),
      this.repositories.compatibility.listByTargetProductId(productId),
    ]);

    if (!product) {
      return null;
    }

    return {
      product,
      documents,
      images,
      compatibility: {
        outgoing,
        incoming,
      },
    };
  }

  async findProductsByRoomSize(input: FindProductsByRoomSizeInput): Promise<ProductMatch[]> {
    const minPower = Math.max(10, Math.round(input.areaSqm * 0.4));
    const maxPower = Math.max(minPower, Math.round(input.areaSqm * 2.2));

    const response = await this.searchProducts({
      filters: {
        minPowerWatts: minPower,
        maxPowerWatts: maxPower,
        indoorOutdoor: input.indoorOutdoor ? [input.indoorOutdoor] : undefined,
      },
      pagination: { limit: 40 },
    });

    return response.items.map((product) => ({
      product,
      score: 0.75,
      reasons: [
        `Power range overlaps expected room-size envelope (${minPower}-${maxPower}W).`,
      ],
    }));
  }

  async findProductsBySpl(input: FindProductsBySplInput): Promise<ProductMatch[]> {
    const response = await this.searchProducts({
      filters: {
        statuses: ["active"],
      },
      pagination: { limit: 100 },
    });

    return response.items
      .filter((product) => {
        const sensitivity = product.specifications.sensitivityDb;
        if (!sensitivity) {
          return false;
        }

        const possibleSensitivity = sensitivity.max ?? sensitivity.min ?? 0;
        return possibleSensitivity >= input.targetSplDb - 20;
      })
      .map((product) => ({
        product,
        score: 0.7,
        reasons: ["Sensitivity appears suitable for requested SPL target envelope."],
      }));
  }

  async findCompatibleAmplifiers(input: FindCompatibleAmplifiersInput) {
    const outgoing = await this.repositories.compatibility.listBySourceProductId(input.speakerProductId);

    const amplifierLinks = outgoing.filter((item) => item.relationType === "compatible-amplifier");
    const products = await this.repositories.products.listByIds(amplifierLinks.map((item) => item.targetProductId));
    const productsById = new Map(products.map((item) => [item.id, item]));

    return amplifierLinks
      .map((relation) => {
        const product = productsById.get(relation.targetProductId);
        if (!product) {
          return null;
        }

        return {
          product,
          relation,
        };
      })
      .filter((item): item is { product: Product; relation: ProductCompatibility } => Boolean(item));
  }

  async findCeilingSpeakers(input: FindCeilingSpeakersInput): Promise<ProductMatch[]> {
    const response = await this.searchProducts({
      filters: {
        ...input.filters,
        speakerTypes: ["ceiling"],
      },
      pagination: { limit: 60 },
    });

    return response.items.map((product) => ({
      product,
      score: 0.8,
      reasons: ["Speaker type is ceiling."],
    }));
  }

  async findOutdoorSolutions(input: FindOutdoorSolutionsInput): Promise<ProductMatch[]> {
    const response = await this.searchProducts({
      filters: {
        ...input.filters,
        indoorOutdoor: ["outdoor", "both"],
      },
      pagination: { limit: 80 },
    });

    return response.items
      .filter((product) => {
        if (!input.minIpRating) {
          return true;
        }

        const ip = product.specifications.ipRating ?? "";
        return ip.localeCompare(input.minIpRating, undefined, { sensitivity: "base" }) >= 0;
      })
      .map((product) => ({
        product,
        score: 0.72,
        reasons: ["Configured for outdoor placement and matches IP constraint envelope."],
      }));
  }

  async findProductsByProjectRequirements(input: FindProductsByProjectRequirementsInput): Promise<ProductMatch[]> {
    const queryTerms = Object.entries(input.requirements)
      .map(([key, value]) => `${key} ${Array.isArray(value) ? value.join(" ") : String(value)}`)
      .join(" ")
      .trim();

    const response = await this.searchProducts({
      query: queryTerms,
      filters: input.filters,
      pagination: { limit: 120 },
    });

    return response.items.map((product, index) => ({
      product,
      score: Math.max(0.35, 1 - index * 0.02),
      reasons: ["Matched against project requirement terms and active product filters."],
    }));
  }
}
