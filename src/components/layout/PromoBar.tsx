"use client";

import { useState } from "react";
import Link from "next/link";
import { CloseIcon, ChevronRightIcon } from "@/components/ui/icons";

export function PromoBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="border-b border-neutral-200 bg-white text-navy">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs sm:gap-3 sm:text-sm sm:px-6">
        <button
          onClick={() => setOpen(false)}
          aria-label="Dismiss announcement"
          className="rounded-full p-1 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-navy"
        >
          <CloseIcon />
        </button>

        <span className="font-semibold">Premium Selection</span>
        <span className="hidden text-neutral-400 sm:inline">—</span>
        <span className="hidden text-neutral-500 sm:inline">
          Free Shipping on Orders Over Rp800.000
        </span>

        <Link
          href="/"
          className="flex shrink-0 items-center gap-0.5 font-medium text-navy transition-colors hover:text-accent"
        >
          Shop All
          <ChevronRightIcon width={14} height={14} />
        </Link>
      </div>
    </div>
  );
}
