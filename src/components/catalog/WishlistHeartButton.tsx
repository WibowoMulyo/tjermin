"use client";

import { motion } from "framer-motion";
import { HeartIcon } from "@/components/ui/icons";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleWishlist, selectIsWishlisted } from "@/store/wishlistSlice";
import { useHydrated } from "@/hooks/useHydrated";
import type { Product } from "@/types/product";

export function WishlistHeartButton({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const hydrated = useHydrated();
  const wished = useAppSelector(selectIsWishlisted(product.id)) && hydrated;

  return (
    <button
      type="button"
      aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        dispatch(toggleWishlist(product));
      }}
      className={`absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-all duration-300 hover:bg-white ${
        wished
          ? "text-red-500 opacity-100"
          : "text-navy opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
      }`}
    >
      <motion.span
        key={wished ? "on" : "off"}
        initial={{ scale: 0.6 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 15 }}
      >
        <HeartIcon filled={wished} width={17} height={17} />
      </motion.span>
    </button>
  );
}
