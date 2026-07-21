import type { Product } from "@/types/product";
import { USD_TO_IDR } from "@/lib/format";

export type SortId = "featured" | "price-asc" | "price-desc" | "rating";

export const SORT_OPTIONS: { id: SortId; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "rating", label: "Top Rated" },
];

export interface PriceRange {
  id: string;
  label: string;
  min: number;
  max: number;
}

export const PRICE_RANGES: PriceRange[] = [
  { id: "all", label: "All Prices", min: 0, max: Infinity },
  { id: "u500", label: "Under Rp500.000", min: 0, max: 500_000 },
  { id: "500-1500", label: "Rp500.000 – Rp1.500.000", min: 500_000, max: 1_500_000 },
  { id: "1500-3000", label: "Rp1.500.000 – Rp3.000.000", min: 1_500_000, max: 3_000_000 },
  { id: "o3000", label: "Over Rp3.000.000", min: 3_000_000, max: Infinity },
];

export function filterAndSort(
  products: Product[],
  opts: { category: string; priceId: string; sort: SortId },
): Product[] {
  const range = PRICE_RANGES.find((r) => r.id === opts.priceId);

  const filtered = products.filter((p) => {
    if (opts.category !== "all" && p.category !== opts.category) return false;
    if (range) {
      const idr = p.price * USD_TO_IDR;
      if (idr < range.min || idr >= range.max) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (opts.sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      sorted.sort((a, b) => b.rating.rate - a.rating.rate);
      break;
  }
  return sorted;
}
