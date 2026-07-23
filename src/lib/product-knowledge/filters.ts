import type { KnowledgeEntityStatus, MountingOption, Product, ProductPlacement } from "@/lib/product-knowledge/types";

export interface ProductFilters {
  brandIds?: string[];
  categoryIds?: string[];
  indoorOutdoor?: ProductPlacement[];
  minPowerWatts?: number;
  maxPowerWatts?: number;
  minCoverageDegrees?: number;
  maxCoverageDegrees?: number;
  speakerTypes?: string[];
  mountingOptions?: MountingOption[];
  voltage?: Array<"70V" | "100V" | "low-z">;
  impedanceOhms?: number[];
  statuses?: KnowledgeEntityStatus[];
}

function overlapsNumberRange(input: { min?: number; max?: number }, minimum?: number, maximum?: number) {
  if (minimum === undefined && maximum === undefined) {
    return true;
  }

  const rangeMin = input.min ?? Number.NEGATIVE_INFINITY;
  const rangeMax = input.max ?? Number.POSITIVE_INFINITY;
  const min = minimum ?? Number.NEGATIVE_INFINITY;
  const max = maximum ?? Number.POSITIVE_INFINITY;

  return rangeMax >= min && rangeMin <= max;
}

export function matchesProductFilters(product: Product, filters?: ProductFilters): boolean {
  if (!filters) {
    return true;
  }

  if (filters.brandIds?.length && !filters.brandIds.includes(product.brandId)) {
    return false;
  }

  if (filters.categoryIds?.length && !filters.categoryIds.includes(product.categoryId)) {
    return false;
  }

  if (
    filters.indoorOutdoor?.length &&
    (!product.specifications.indoorOutdoor || !filters.indoorOutdoor.includes(product.specifications.indoorOutdoor))
  ) {
    return false;
  }

  if (!overlapsNumberRange(product.specifications.powerWatts ?? {}, filters.minPowerWatts, filters.maxPowerWatts)) {
    return false;
  }

  if (
    !overlapsNumberRange(
      {
        min: product.specifications.coverageDegreesHorizontal?.min,
        max: product.specifications.coverageDegreesHorizontal?.max,
      },
      filters.minCoverageDegrees,
      filters.maxCoverageDegrees,
    )
  ) {
    return false;
  }

  if (
    filters.speakerTypes?.length &&
    (!product.specifications.speakerType || !filters.speakerTypes.includes(product.specifications.speakerType))
  ) {
    return false;
  }

  if (
    filters.mountingOptions?.length &&
    !filters.mountingOptions.some((item) => product.specifications.mountingOptions?.includes(item))
  ) {
    return false;
  }

  if (
    filters.voltage?.length &&
    !filters.voltage.some((item) => product.specifications.voltageTap?.includes(item))
  ) {
    return false;
  }

  if (
    filters.impedanceOhms?.length &&
    (!product.specifications.impedanceOhms ||
      !filters.impedanceOhms.some((value) =>
        overlapsNumberRange(product.specifications.impedanceOhms ?? {}, value, value),
      ))
  ) {
    return false;
  }

  if (filters.statuses?.length && !filters.statuses.includes(product.status)) {
    return false;
  }

  return true;
}
