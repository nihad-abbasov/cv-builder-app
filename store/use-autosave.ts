"use client";

import { useEffect, useRef } from "react";

import { useCVStore } from "./cv-store";
import { saveCVToStorage } from "@/utils/local-storage";

const DEBOUNCE_MS = 600;

export function useAutoSave(): void {
  const data = useCVStore((s) => s.data);
  const hydrated = useCVStore((s) => s.hydrated);
  const firstRun = useRef(true);

  useEffect(() => {
    if (!hydrated) return;
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const handle = window.setTimeout(() => {
      saveCVToStorage(data);
    }, DEBOUNCE_MS);
    return () => window.clearTimeout(handle);
  }, [data, hydrated]);
}
