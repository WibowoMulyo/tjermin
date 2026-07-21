"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { productsQuery, categoriesQuery } from "@/lib/queries";
import { filterAndSort, type SortId } from "@/lib/filters";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductCardSkeleton } from "@/components/catalog/ProductCardSkeleton";
import { FilterSidebar } from "@/components/catalog/FilterSidebar";
import { SortDropdown } from "@/components/catalog/SortDropdown";
import { Grid2Icon, Grid3Icon, ListIcon, SlidersIcon } from "@/components/ui/icons";
import { useHydrated } from "@/hooks/useHydrated";

type ViewMode = "grid3" | "grid2" | "list";

const VIEW_CLASSES: Record<ViewMode, string> = {
  grid3: "grid grid-cols-2 gap-4 sm:grid-cols-3",
  grid2: "grid grid-cols-1 gap-4 sm:grid-cols-2",
  list: "flex flex-col gap-4",
};

const VIEW_PAGE_SIZE: Record<ViewMode, number> = {
  grid3: 9,
  grid2: 6,
  list: 9,
};

const VIEW_OPTIONS: {
  id: ViewMode;
  label: string;
  Icon: typeof Grid3Icon;
  desktopOnly?: boolean;
}[] = [
  { id: "grid3", label: "3 columns", Icon: Grid3Icon },
  { id: "grid2", label: "2 columns", Icon: Grid2Icon },
  { id: "list", label: "List", Icon: ListIcon, desktopOnly: true },
];

const gridContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const gridItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export function CatalogView() {
  const { data, isPending, isError, refetch } = useQuery(productsQuery());
  const { data: categories = [] } = useQuery(categoriesQuery());
  const hydrated = useHydrated();

  const searchParams = useSearchParams();
  const search = (searchParams.get("q") ?? "").trim().toLowerCase();
  const categoryParam = searchParams.get("category") ?? "all";

  const [category, setCategory] = useState(categoryParam);
  const [priceId, setPriceId] = useState("all");
  const [sort, setSort] = useState<SortId>("featured");
  const [view, setView] = useState<ViewMode>("grid3");
  const pageSize = VIEW_PAGE_SIZE[view];
  const [visible, setVisible] = useState(VIEW_PAGE_SIZE.grid3);
  const [mobileFilters, setMobileFilters] = useState(false);

  useEffect(() => setCategory(categoryParam), [categoryParam]);

  useEffect(() => setVisible(pageSize), [category, priceId, sort, search, pageSize]);

  const filtered = useMemo(() => {
    if (!data) return [];
    const bySearch = search
      ? data.filter(
          (p) =>
            p.title.toLowerCase().includes(search) ||
            p.description.toLowerCase().includes(search),
        )
      : data;
    return filterAndSort(bySearch, { category, priceId, sort });
  }, [data, category, priceId, sort, search]);
  const shown = filtered.slice(0, visible);

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <p className="text-neutral-600">Something went wrong loading products.</p>
        <button
          onClick={() => refetch()}
          className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
      <aside className="lg:block">
        <button
          onClick={() => setMobileFilters((o) => !o)}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 py-2.5 text-sm font-medium text-navy lg:hidden"
        >
          <SlidersIcon /> Filters & Sort
        </button>
        <div
          className={`${mobileFilters ? "mt-4 block" : "hidden"} lg:sticky lg:top-24 lg:mt-0 lg:block`}
        >
          <FilterSidebar
            categories={categories}
            category={category}
            onCategory={setCategory}
            priceId={priceId}
            onPrice={setPriceId}
            sort={sort}
            onSort={setSort}
          />
        </div>
      </aside>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-neutral-500">
            {isPending ? (
              "Loading…"
            ) : search ? (
              <>
                {filtered.length} results for{" "}
                <span className="font-medium text-navy">“{search}”</span>
                <Link href="/" className="ml-2 text-accent hover:underline">
                  clear
                </Link>
              </>
            ) : (
              `${filtered.length} products`
            )}
          </p>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <SortDropdown value={sort} onChange={setSort} />
            </div>
            <div className="flex items-center gap-1 rounded-lg border border-neutral-300 p-1">
              {VIEW_OPTIONS.map(({ id, label, Icon, desktopOnly }) => (
                <button
                  key={id}
                  onClick={() => setView(id)}
                  aria-label={label}
                  aria-pressed={view === id}
                  className={`rounded-md p-1.5 transition-colors ${
                    desktopOnly ? "hidden sm:block" : ""
                  } ${
                    view === id
                      ? "bg-navy text-white"
                      : "text-neutral-500 hover:bg-neutral-100"
                  }`}
                >
                  <Icon />
                </button>
              ))}
            </div>
          </div>
        </div>

        {isPending ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center text-neutral-500">
            {search
              ? `No products match “${search}”.`
              : "No products match your filters."}
          </div>
        ) : (
          <>
            <motion.div
              key={`${category}-${priceId}-${sort}-${view}`}
              variants={gridContainer}
              // Prefetched content stays visible on first paint; the stagger only runs after hydration.
              initial={hydrated ? "hidden" : false}
              animate="show"
              className={VIEW_CLASSES[view]}
            >
              {shown.map((product) => (
                <motion.div key={product.id} variants={gridItem}>
                  <ProductCard
                    product={product}
                    view={view === "list" ? "list" : "grid"}
                  />
                </motion.div>
              ))}
            </motion.div>

            {visible < filtered.length && (
              <div className="mt-10 flex justify-center">
                <button
                  onClick={() => setVisible((v) => v + pageSize)}
                  className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
                >
                  Show More Products
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
