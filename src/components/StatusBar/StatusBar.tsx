import { useState } from "react";
import s from "./StatusBar.module.css";

interface StatusBarProps {
  count: number;
  duration: string;
  size?: string;
  summary?: string;
}

export function StatusBar({
  count,
  duration,
  size = "—",
  summary,
}: StatusBarProps) {
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [artwork, setArtwork] = useState(false);

  return (
    <footer className={`${s.statusbar} linen`}>
      <svg className={s.defs} width="0" height="0" aria-hidden="true">
        <defs>
          <linearGradient id="sbBlueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7ab2e6" />
            <stop offset="100%" stopColor="#2363a2" />
          </linearGradient>
        </defs>
      </svg>

      <div className={s.left}>
        <button className={s.btn} aria-label="New Playlist">
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path
              d="M6 1.5 V10.5 M1.5 6 H10.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <button
          className={`${s.btn} ${shuffle ? s.active : ""}`}
          aria-label="Shuffle"
          aria-pressed={shuffle}
          onClick={() => setShuffle((v) => !v)}
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M1 4 H4 L11 12 H14" />
            <path d="M12 10 L14.5 12 L12 14" />
            <path d="M1 12 H4 L6 10" />
            <path d="M10 6 L11 4 H14" />
            <path d="M12 2 L14.5 4 L12 6" />
          </svg>
        </button>
        <button
          className={`${s.btn} ${repeat ? s.active : ""}`}
          aria-label="Repeat"
          aria-pressed={repeat}
          onClick={() => setRepeat((v) => !v)}
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 8 V6 A2 2 0 0 1 6 4 H12" />
            <path d="M10 2 L12.5 4 L10 6" />
            <path d="M12 8 V10 A2 2 0 0 1 10 12 H4" />
            <path d="M6 14 L3.5 12 L6 10" />
          </svg>
        </button>
        <button
          className={`${s.btn} ${s.artwork} ${artwork ? s.active : ""}`}
          aria-label="Show artwork"
          aria-pressed={artwork}
          onClick={() => setArtwork((v) => !v)}
        >
          <svg
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <rect x="1.5" y="2.5" width="11" height="9" rx="1" />
            <path d="M1.5 9 L5 6 L8 8.5 L9.5 7.2 L12.5 9.5" />
            <circle cx="4.6" cy="5" r="0.9" fill="currentColor" stroke="none" />
          </svg>
        </button>
      </div>
      <div className={s.center}>
        {summary ??
          `${count} ${count === 1 ? "item" : "items"}, ${duration} total, ${size}`}
      </div>
      <div className={s.right} />
    </footer>
  );
}
