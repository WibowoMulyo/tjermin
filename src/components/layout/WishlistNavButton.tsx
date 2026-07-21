"use client";

import Link from "next/link";
import { useAppSelector } from "@/store/hooks";
import { selectWishlistCount } from "@/store/wishlistSlice";
import { useHydrated } from "@/hooks/useHydrated";
import { HeartIcon } from "@/components/ui/icons";

export function WishlistNavButton() {
  const hydrated = useHydrated();
  const count = useAppSelector(selectWishlistCount);

  return (
    <Link
      href="/wishlist"
      aria-label="Wishlist"
      className="relative rounded-full p-2 text-navy transition-colors hover:bg-neutral-100"
    >
      <HeartIcon width={20} height={20} />
      {hydrated && count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
