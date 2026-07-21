"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  clearCart,
  removeItem,
  selectCartQuantity,
  selectCartItems,
  selectCartTotal,
  updateQuantity,
} from "@/store/cartSlice";
import { useHydrated } from "@/hooks/useHydrated";
import { formatIDR } from "@/lib/format";
import { QuantitySelector } from "@/components/product/QuantitySelector";

export function CartView() {
  const hydrated = useHydrated();
  const items = useAppSelector(selectCartItems);
  const quantity = useAppSelector(selectCartQuantity);
  const total = useAppSelector(selectCartTotal);
  const dispatch = useAppDispatch();

  if (!hydrated) {
    return <div className="py-20 text-center text-neutral-400">Loading cart…</div>;
  }

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-4 py-20 text-center"
      >
        <p className="text-neutral-600">Your cart is empty.</p>
        <Link
          href="/"
          className="rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          Continue shopping
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px] lg:gap-8">
      <ul className="divide-y divide-neutral-200 rounded-xl border border-neutral-200">
        <AnimatePresence initial={false}>
          {items.map(({ product, quantity }) => (
            <motion.li
              key={product.id}
              layout
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="flex gap-3 overflow-hidden p-3 sm:gap-4 sm:p-4"
            >
              <div className="relative h-20 w-20 shrink-0 rounded-lg bg-neutral-50 p-2">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link
                  href={`/products/${product.id}`}
                  className="line-clamp-2 text-sm font-semibold text-navy hover:underline"
                >
                  {product.title}
                </Link>
                <p className="mt-1 text-sm font-bold text-navy">
                  {formatIDR(product.price)}
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-2">
                  <QuantitySelector
                    size="sm"
                    value={quantity}
                    onChange={(v) =>
                      dispatch(updateQuantity({ id: product.id, quantity: v }))
                    }
                  />
                  <button
                    onClick={() => dispatch(removeItem(product.id))}
                    className="text-xs text-neutral-400 transition-colors hover:text-red-500"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <aside className="h-fit rounded-xl border border-neutral-200 p-5 lg:sticky lg:top-24">
        <h2 className="text-lg font-bold text-navy">Order Summary</h2>
        <div className="mt-4 space-y-3 text-sm">
          <ul className="space-y-2">
            {items.map(({ product, quantity: qty }) => (
              <li
                key={product.id}
                className="flex items-start justify-between gap-3 text-neutral-600"
              >
                <span className="min-w-0 flex-1 truncate">
                  {product.title}
                  <span className="text-neutral-400"> × {qty}</span>
                </span>
                <span className="shrink-0 font-medium text-navy">
                  {formatIDR(product.price * qty)}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex justify-between border-t border-neutral-200 pt-3 text-neutral-600">
            <span>Shipping</span>
            <span className="font-medium text-accent">Free</span>
          </div>
          <div className="flex justify-between text-base">
            <span className="font-semibold text-navy">
              Total{" "}
              <span className="text-sm font-normal text-neutral-400">
                ({quantity} items)
              </span>
            </span>
            <span className="font-bold text-navy">{formatIDR(total)}</span>
          </div>
        </div>
        <button className="mt-5 w-full rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light">
          Checkout
        </button>
        <button
          onClick={() => dispatch(clearCart())}
          className="mt-2 w-full rounded-lg px-4 py-2 text-sm text-neutral-500 transition-colors hover:text-red-500"
        >
          Clear cart
        </button>
      </aside>
    </div>
  );
}
