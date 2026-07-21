"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { productsQuery } from "@/lib/queries";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ChevronRightIcon } from "@/components/ui/icons";
import type { Product } from "@/types/product";

export function RelatedProducts({ product }: { product: Product }) {
  const { data = [] } = useQuery(productsQuery());

  const others = data.filter((p) => p.id !== product.id);
  const sameCategory = others.filter((p) => p.category === product.category);
  const related = [...sameCategory, ...others.filter((p) => p.category !== product.category)].slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-navy">You might also like</h2>
        <Link
          href="/"
          className="flex items-center gap-0.5 text-sm font-medium text-neutral-500 transition-colors hover:text-accent"
        >
          More Products
          <ChevronRightIcon width={14} height={14} />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {related.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
