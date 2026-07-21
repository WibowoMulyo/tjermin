import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/get-query-client";
import { productQuery, productsQuery } from "@/lib/queries";
import { ProductDetailView } from "@/components/product/ProductDetailView";

// In Next.js 16 `params` is a Promise and must be awaited.
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const queryClient = getQueryClient();
  await Promise.all([
    queryClient.prefetchQuery(productQuery(id)),
    queryClient.prefetchQuery(productsQuery()),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductDetailView id={id} />
    </HydrationBoundary>
  );
}
