import type { Metadata } from "next";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/get-query-client";
import { productQuery, productsQuery } from "@/lib/queries";
import { getProduct } from "@/lib/api";
import { ProductDetailView } from "@/components/product/ProductDetailView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const product = await getProduct(id);
    const description = product.description.slice(0, 160);
    return {
      title: product.title,
      description,
      openGraph: {
        title: product.title,
        description,
        images: [{ url: product.image, alt: product.title }],
      },
      twitter: {
        card: "summary_large_image",
        title: product.title,
        description,
        images: [product.image],
      },
    };
  } catch {
    return { title: "Product" };
  }
}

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
