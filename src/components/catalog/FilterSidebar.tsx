"use client";

import { PRICE_RANGES, SORT_OPTIONS, type SortId } from "@/lib/filters";
import { formatCategory } from "@/lib/product-meta";
import { SlidersIcon } from "@/components/ui/icons";

export function FilterSidebar({
  categories,
  category,
  onCategory,
  priceId,
  onPrice,
  sort,
  onSort,
}: {
  categories: string[];
  category: string;
  onCategory: (c: string) => void;
  priceId: string;
  onPrice: (id: string) => void;
  sort: SortId;
  onSort: (id: SortId) => void;
}) {
  const categoryOptions = ["all", ...categories];

  return (
    <div className="space-y-6 text-sm">
      <p className="flex items-center gap-2 font-semibold text-navy">
        <SlidersIcon width={16} height={16} />
        Filters
      </p>

      <div className="lg:hidden">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">
          Sort
        </p>
        <ul className="space-y-1">
          {SORT_OPTIONS.map((o) => {
            const active = o.id === sort;
            return (
              <li key={o.id}>
                <button
                  onClick={() => onSort(o.id)}
                  className={`w-full rounded-md px-2 py-1.5 text-left transition-colors ${
                    active
                      ? "bg-accent-soft font-medium text-accent-dark"
                      : "text-neutral-600 hover:bg-neutral-100"
                  }`}
                >
                  {o.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">
          Category
        </p>
        <ul className="space-y-1">
          {categoryOptions.map((c) => {
            const active = c === category;
            return (
              <li key={c}>
                <button
                  onClick={() => onCategory(c)}
                  className={`w-full rounded-md px-2 py-1.5 text-left capitalize transition-colors ${
                    active
                      ? "bg-accent-soft font-medium text-accent-dark"
                      : "text-neutral-600 hover:bg-neutral-100"
                  }`}
                >
                  {c === "all" ? "All Categories" : formatCategory(c)}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">
          Price Range
        </p>
        <ul className="space-y-1.5">
          {PRICE_RANGES.map((r) => (
            <li key={r.id}>
              <label className="flex cursor-pointer items-center gap-2 text-neutral-600">
                <input
                  type="radio"
                  name="price"
                  checked={priceId === r.id}
                  onChange={() => onPrice(r.id)}
                  className="accent-accent"
                />
                {r.label}
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
