import { useCallback, useSyncExternalStore } from "react";

/**
 * Subscribe to a CSS media query. Uses useSyncExternalStore — the idiomatic way
 * to read from an external store like matchMedia — so there's no cascading
 * render and SSR gets a stable `false` fallback.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (callback: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    },
    [query],
  );

  const getSnapshot = () => window.matchMedia(query).matches;

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
