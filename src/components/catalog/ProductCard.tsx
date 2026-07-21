import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatIDR } from "@/lib/format";
import { getBadge, formatCategory } from "@/lib/product-meta";
import { Rating } from "@/components/ui/Rating";
import { AddToCartButton } from "@/components/catalog/AddToCartButton";
import { WishlistHeartButton } from "@/components/catalog/WishlistHeartButton";
import { ChevronRightIcon } from "@/components/ui/icons";

export function ProductCard({
  product,
  view = "grid",
}: {
  product: Product;
  view?: "grid" | "list";
}) {
  const badge = getBadge(product);

  if (view === "list") {
    return (
      <Link
        href={`/products/${product.id}`}
        className="group flex items-stretch gap-5 rounded-xl border border-neutral-200 bg-white p-4 transition-all duration-300 hover:border-neutral-300 hover:shadow-md"
      >
        <div className="relative aspect-square w-28 shrink-0 self-center overflow-hidden rounded-lg bg-neutral-50 p-3 sm:w-36">
          {badge && (
            <span
              className={`absolute left-1.5 top-1.5 z-10 rounded px-1.5 py-0.5 text-[9px] font-semibold uppercase ${badge.className}`}
            >
              {badge.label}
            </span>
          )}
          <WishlistHeartButton product={product} />
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="150px"
            className="object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <Rating rate={product.rating.rate} count={product.rating.count} size={13} />
          <h3 className="mt-1.5 line-clamp-1 text-sm font-semibold text-neutral-900 sm:text-base">
            {product.title}
          </h3>
          <p className="mt-0.5 text-xs capitalize text-neutral-500">
            {formatCategory(product.category)}
          </p>
          <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-neutral-400">
            {product.description}
          </p>

          <div className="mt-auto flex items-center justify-between gap-4 border-t border-neutral-100 pt-3">
            <span className="text-lg font-bold text-navy">
              {formatIDR(product.price)}
            </span>
            <div className="w-36 shrink-0" onClick={(e) => e.preventDefault()}>
              <AddToCartButton product={product} />
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-neutral-50 p-6">
        {badge && (
          <span
            className={`absolute left-3 top-3 z-10 rounded-md px-2 py-1 text-[10px] font-semibold uppercase tracking-wide ${badge.className}`}
          >
            {badge.label}
          </span>
        )}
        <WishlistHeartButton product={product} />
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <AddToCartButton product={product} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <Rating rate={product.rating.rate} count={product.rating.count} size={13} />
        <h3 className="line-clamp-1 text-sm font-semibold text-neutral-900">
          {product.title}
        </h3>
        <p className="line-clamp-1 text-xs text-neutral-500">
          {formatCategory(product.category)}
        </p>
        <p className="mb-1 line-clamp-2 text-xs leading-5 text-neutral-400">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-neutral-100 pt-4">
          <span className="text-base font-bold text-navy">
            {formatIDR(product.price)}
          </span>
          <span className="flex items-center gap-0.5 text-xs font-medium text-neutral-500 transition-colors group-hover:text-accent">
            View
            <ChevronRightIcon width={14} height={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}
