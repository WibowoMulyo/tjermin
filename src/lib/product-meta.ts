import type { Product } from "@/types/product";

export interface Badge {
  label: string;
  className: string;
}

export function getBadge(product: Product): Badge | null {
  if (product.rating.rate >= 4.5)
    return { label: "Popular", className: "bg-accent text-white" };
  if (product.rating.count >= 400)
    return { label: "Best Seller", className: "bg-amber-500 text-white" };
  return null;
}

export function getSku(id: number): string {
  return `TJ-${String(id).padStart(5, "0")}`;
}

export function formatCategory(category: string): string {
  return category
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
