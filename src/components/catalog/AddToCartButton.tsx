"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppDispatch } from "@/store/hooks";
import { addItem } from "@/store/cartSlice";
import type { Product } from "@/types/product";

export function AddToCartButton({
  product,
  quantity = 1,
  className = "",
  label = "Add to Cart",
}: {
  product: Product;
  quantity?: number;
  className?: string;
  label?: string;
}) {
  const dispatch = useAppDispatch();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addItem({ product, quantity }));
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1300);
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileTap={{ scale: 0.95 }}
      animate={added ? { backgroundColor: "#1f9d63" } : { backgroundColor: "#1b2a4a" }}
      className={
        className ||
        "flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={added ? "added" : "idle"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15 }}
          className="flex items-center gap-1.5"
        >
          {added ? "Added ✓" : label}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
