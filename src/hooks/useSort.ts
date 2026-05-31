import { useMemo } from "react";
import type { Project, SortState } from "../types/project";

export function useSort(items: Project[], sort: SortState): Project[] {
  return useMemo(() => {
    const copy = [...items];
    copy.sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      let cmp: number;
      if (typeof av === "number" && typeof bv === "number") {
        cmp = av - bv;
      } else {
        cmp = String(av).localeCompare(String(bv));
      }
      return sort.dir === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [items, sort.key, sort.dir]);
}
