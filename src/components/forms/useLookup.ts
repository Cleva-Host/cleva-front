"use client";

import { useEffect, useState } from "react";

export type LookupState<T> = { phase: "idle" } | { phase: "loading" } | { phase: "done"; data: T } | { phase: "error" };

/**
 * Runs `load(key)` once per key, ignoring results that arrive after the key
 * changes or the component unmounts. A null key means "nothing to look up".
 */
export function useLookup<T>(key: string | null, load: (key: string) => Promise<T>): LookupState<T> {
  const [state, setState] = useState<LookupState<T>>(key ? { phase: "loading" } : { phase: "idle" });

  useEffect(() => {
    if (!key) return;
    let isCurrent = true;
    load(key)
      .then((data) => isCurrent && setState({ phase: "done", data }))
      .catch((error: unknown) => {
        console.error(`[cleva] lookup failed for ${key}`, error);
        if (isCurrent) setState({ phase: "error" });
      });
    return () => {
      isCurrent = false;
    };
  }, [key, load]);

  return state;
}
