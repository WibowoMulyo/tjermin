import { Suspense } from "react";
import Image from "next/image";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/get-query-client";
import { productsQuery, categoriesQuery } from "@/lib/queries";
import { CatalogView } from "@/components/catalog/CatalogView";
import { Newsletter } from "@/components/catalog/Newsletter";
import { ProductCardSkeleton } from "@/components/catalog/ProductCardSkeleton";

export default async function Home() {
  const queryClient = getQueryClient();
  await Promise.all([
    queryClient.prefetchQuery(productsQuery()),
    queryClient.prefetchQuery(categoriesQuery()),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <section className="relative overflow-hidden text-white">
        <Image
          src="/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy/80" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Tjermin Marketplace
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/80 sm:text-base">
            Find your perfect thing from our premium selection.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <Suspense fallback={<CatalogFallback />}>
          <CatalogView />
        </Suspense>
      </section>

      <Newsletter />
    </HydrationBoundary>
  );
}

function CatalogFallback() {
  return (
    <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
      <div className="hidden lg:block" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
