"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearWishlist, selectWishlistItems } from "@/store/wishlistSlice";
import { useHydrated } from "@/hooks/useHydrated";
import { ProductCard } from "@/components/catalog/ProductCard";

export function WishlistView() {
  const hydrated = useHydrated();
  const items = useAppSelector(selectWishlistItems);
  const dispatch = useAppDispatch();

  if (!hydrated) {
    return (
      <div className="py-20 text-center text-neutral-400">Loading wishlist…</div>
    );
  }

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-4 py-20 text-center"
      >
        <p className="text-neutral-600">Your wishlist is empty.</p>
        <Link
          href="/"
          className="rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          Explore products
        </Link>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-neutral-500">{items.length} products</p>
        <button
          onClick={() => dispatch(clearWishlist())}
          className="text-sm text-neutral-500 transition-colors hover:text-red-500"
        >
          Clear wishlist
        </button>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
