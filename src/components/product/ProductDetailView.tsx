"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { productQuery } from "@/lib/queries";
import { formatIDR } from "@/lib/format";
import { getSku, getBadge, formatCategory } from "@/lib/product-meta";
import { AddToCartButton } from "@/components/catalog/AddToCartButton";
import { Gallery } from "@/components/product/Gallery";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { WishlistButton } from "@/components/product/WishlistButton";
import { Accordion } from "@/components/product/Accordion";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { ChevronRightIcon } from "@/components/ui/icons";

export function ProductDetailView({ id }: { id: string }) {
  const { data: product, isPending, isError } = useQuery(productQuery(id));
  const [quantity, setQuantity] = useState(1);

  if (isPending) return <DetailSkeleton />;

  if (isError || !product) {
    return (
      <div className="py-20 text-center text-neutral-600">
        Product not found.{" "}
        <Link href="/" className="font-semibold text-accent underline">
          Back to catalog
        </Link>
      </div>
    );
  }

  const badge = getBadge(product);

  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-500">
            <li>
              <Link
                href="/"
                className="rounded transition-colors hover:text-navy"
              >
                Home
              </Link>
            </li>
            <li aria-hidden className="text-neutral-300">
              <ChevronRightIcon width={13} height={13} />
            </li>
            <li>
              <Link
                href={`/?category=${encodeURIComponent(product.category)}`}
                className="capitalize transition-colors hover:text-navy"
              >
                {formatCategory(product.category)}
              </Link>
            </li>
            <li aria-hidden className="text-neutral-300">
              <ChevronRightIcon width={13} height={13} />
            </li>
            <li aria-current="page" className="max-w-[12rem] truncate font-medium text-navy sm:max-w-xs">
              {product.title}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <Gallery images={Array(4).fill(product.image)} alt={product.title} />

          <div className="flex min-w-0 flex-col gap-5">
            <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
              {product.title}
            </h1>

            <p className="text-sm leading-6 text-neutral-600">
              {product.description}
            </p>

            <p className="text-3xl font-bold text-navy">
              {formatIDR(product.price)}
            </p>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">
                Category
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-accent px-3 py-1 text-xs font-medium capitalize text-accent-dark">
                  {formatCategory(product.category)}
                </span>
                {badge && (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-stretch gap-3">
              <QuantitySelector value={quantity} onChange={setQuantity} />
              <WishlistButton product={product} />
            </div>

            <AddToCartButton product={product} quantity={quantity} />

            <dl className="mt-2 divide-y divide-neutral-200 border-y border-neutral-200 text-sm">
              <SpecRow label="SKU" value={getSku(product.id)} />
              <SpecRow label="Category" value={formatCategory(product.category)} />
              <SpecRow
                label="Availability"
                value={<span className="font-medium text-accent">In Stock</span>}
              />
            </dl>

            <div>
              <Accordion title="Additional Info">
                Ships within 2–4 business days. Free returns within 30 days. All
                items are quality-checked before dispatch.
              </Accordion>
              <Accordion title="Details">{product.description}</Accordion>
            </div>
          </div>
        </div>
      </div>

      <RelatedProducts product={product} />
    </>
  );
}

function SpecRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <dt className="text-neutral-500">{label}</dt>
      <dd className="text-right font-medium text-navy">{value}</dd>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2">
      <div className="aspect-square animate-pulse rounded-xl bg-neutral-100" />
      <div className="space-y-4">
        <div className="h-8 w-3/4 animate-pulse rounded bg-neutral-100" />
        <div className="h-6 w-1/3 animate-pulse rounded bg-neutral-100" />
        <div className="h-24 w-full animate-pulse rounded bg-neutral-100" />
        <div className="h-11 w-full animate-pulse rounded-lg bg-neutral-100" />
      </div>
    </div>
  );
}
