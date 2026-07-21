"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SearchIcon } from "@/components/ui/icons";

export function SearchBar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) {
      setTerm(q);
      setOpen(true);
    }
  }, []);

  function push(value: string) {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const query = value.trim() ? `/?q=${encodeURIComponent(value.trim())}` : "/";
      router.replace(query, { scroll: false });
    }, 300);
  }

  function handleChange(value: string) {
    setTerm(value);
    push(value);
  }

  return (
    <div className="flex items-center">
      <div
        className={`flex items-center overflow-hidden rounded-full border transition-all duration-300 ${
          open ? "w-40 border-neutral-300 sm:w-56" : "w-0 border-transparent"
        }`}
      >
        <input
          ref={inputRef}
          value={term}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Search products…"
          className="w-full bg-transparent px-3 py-1.5 text-sm text-navy outline-none"
        />
      </div>
      <button
        aria-label="Search"
        onClick={() => {
          setOpen((o) => {
            const next = !o;
            if (next) setTimeout(() => inputRef.current?.focus(), 50);
            else handleChange("");
            return next;
          });
        }}
        className="rounded-full p-2 text-navy transition-colors hover:bg-neutral-100"
      >
        <SearchIcon />
      </button>
    </div>
  );
}
