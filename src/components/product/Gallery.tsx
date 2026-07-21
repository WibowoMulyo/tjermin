"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const many = images.length > 1;

  const go = (next: number) =>
    setIndex((next + images.length) % images.length);

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="group relative aspect-square overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 p-8"
          >
            <Image
              src={images[index]}
              alt={alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain transition-transform duration-500 group-hover:scale-105"
              priority
            />
          </motion.div>
        </AnimatePresence>

        {many && (
          <>
            <button
              onClick={() => go(index - 1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-navy shadow transition-colors hover:bg-white"
            >
              <ChevronLeftIcon />
            </button>
            <button
              onClick={() => go(index + 1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-navy shadow transition-colors hover:bg-white"
            >
              <ChevronRightIcon />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-navy/80 px-2.5 py-1 text-xs font-medium text-white">
              {index + 1}/{images.length}
            </span>
          </>
        )}
      </div>

      {many && (
        <div className="flex gap-2 sm:gap-3">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`View image ${i + 1}`}
              className={`relative aspect-square min-w-0 flex-1 overflow-hidden rounded-lg border bg-neutral-50 p-2 transition-colors ${
                i === index ? "border-navy" : "border-neutral-200 hover:border-neutral-300"
              }`}
            >
              <Image src={src} alt="" fill sizes="25vw" className="object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
