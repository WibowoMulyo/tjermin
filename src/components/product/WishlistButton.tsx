"use client";

import { motion } from "framer-motion";
import { HeartIcon } from "@/components/ui/icons";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleWishlist, selectIsWishlisted } from "@/store/wishlistSlice";
import { useHydrated } from "@/hooks/useHydrated";
import type { Product } from "@/types/product";

export function WishlistButton({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const hydrated = useHydrated();
  const wished = useAppSelector(selectIsWishlisted(product.id)) && hydrated;

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleWishlist(product))}
      className={`flex flex-1 items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-colors ${
        wished
          ? "border-accent bg-accent-soft text-accent-dark"
          : "border-neutral-300 text-neutral-600 hover:border-navy hover:text-navy"
      }`}
    >
      <motion.span
        key={wished ? "on" : "off"}
        initial={{ scale: 0.6 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 15 }}
        className={wished ? "text-accent" : ""}
      >
        <HeartIcon filled={wished} />
      </motion.span>
      {wished ? "Wishlisted" : "Wishlist"}
    </button>
  );
}
