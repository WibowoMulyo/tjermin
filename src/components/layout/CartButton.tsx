"use client";

import Link from "next/link";
import { useAppSelector } from "@/store/hooks";
import { selectCartCount } from "@/store/cartSlice";
import { useHydrated } from "@/hooks/useHydrated";
import { CartIcon } from "@/components/ui/icons";

export function CartButton() {
  const hydrated = useHydrated();
  const count = useAppSelector(selectCartCount);

  return (
    <Link
      href="/cart"
      aria-label="Cart"
      className="relative rounded-full p-2 text-navy transition-colors hover:bg-neutral-100"
    >
      <CartIcon />
      {hydrated && count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
