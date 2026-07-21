import type { Product } from "@/types/product";

const BASE_URL = "https://fakestoreapi.com";

const REVALIDATE_SECONDS = 60 * 60;

async function request<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!res.ok) {
    throw new Error(`Fake Store API error ${res.status} on ${path}`);
  }

  return res.json() as Promise<T>;
}

export function getProducts(): Promise<Product[]> {
  return request<Product[]>("/products");
}

export function getProduct(id: number | string): Promise<Product> {
  return request<Product>(`/products/${id}`);
}

export function getCategories(): Promise<string[]> {
  return request<string[]>("/products/categories");
}
