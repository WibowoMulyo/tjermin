import { queryOptions } from "@tanstack/react-query";
import { getCategories, getProduct, getProducts } from "@/lib/api";

export const queryKeys = {
  products: ["products"] as const,
  product: (id: number | string) => ["product", String(id)] as const,
  categories: ["categories"] as const,
};

export const productsQuery = () =>
  queryOptions({
    queryKey: queryKeys.products,
    queryFn: getProducts,
  });

export const productQuery = (id: number | string) =>
  queryOptions({
    queryKey: queryKeys.product(id),
    queryFn: () => getProduct(id),
  });

export const categoriesQuery = () =>
  queryOptions({
    queryKey: queryKeys.categories,
    queryFn: getCategories,
  });
