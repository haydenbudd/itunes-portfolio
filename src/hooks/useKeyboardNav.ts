import { useEffect } from "react";

interface KeyboardNavOptions {
  enabled: boolean;
  onPrev: () => void;
  onNext: () => void;
  onEnter?: () => void;
}

export function useKeyboardNav({ enabled, onPrev, onNext, onEnter }: KeyboardNavOptions) {
  useEffect(() => {
    if (!enabled) return;
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNext();
      } else if (e.key === "Enter" && onEnter) {
        e.preventDefault();
        onEnter();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [enabled, onPrev, onNext, onEnter]);
}
