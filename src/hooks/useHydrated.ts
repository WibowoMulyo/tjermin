"use client";

import { useEffect, useState } from "react";

// Returns false until mounted to avoid hydration mismatches for persisted UI.
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
