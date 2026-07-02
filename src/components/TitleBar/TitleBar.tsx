import { useRef, useState } from "react";
import s from "./TitleBar.module.css";
import type { Project, ViewMode } from "../../types/project";
import { CoverArt } from "../CoverArt/CoverArt";
import { ViewToggle } from "../ViewToggle/ViewToggle";

interface TitleBarProps {
  nowPlaying: Project | null;
  onMenuClick?: () => void;
  viewMode: ViewMode;
  onViewChange: (v: ViewMode) => void;
  showViewToggle: boolean;
}

export function TitleBar({
  nowPlaying,
  onMenuClick,
  viewMode,
  onViewChange,
  showViewToggle,
}: TitleBarProps) {
  const [volume, setVolume] = useState(0.5);
  const sliderRef = useRef<HTMLDivElement>(null);
  // Rect is cached for the duration of a drag: null means "not dragging",
  // and it avoids a forced layout read on every pointermove.
  const dragRectRef = useRef<DOMRect | null>(null);

  const setVolumeFromClientX = (clientX: number, rect: DOMRect) => {
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setVolume(ratio);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = sliderRef.current;
    if (!el) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRectRef.current = el.getBoundingClientRect();
    setVolumeFromClientX(e.clientX, dragRectRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRectRef.current) return;
    setVolumeFromClientX(e.clientX, dragRectRef.current);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRectRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore — already released
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 0.1 : 0.05;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      setVolume((v) => Math.min(1, v + step));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      setVolume((v) => Math.max(0, v - step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setVolume(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setVolume(1);
    }
  };

  const volumePct = `${volume * 100}%`;

  return (
    <header className={`${s.titlebar} linen`}>
      <div className={s.left}>
        <div className={s.lights}>
          <span className={`${s.light} ${s.close}`} />
          <span className={`${s.light} ${s.min}`} />
          <span className={`${s.light} ${s.max}`} />
        </div>
        <button
          className={s.mobileMenu}
          onClick={onMenuClick}
          aria-label="Menu"
        >
          ≡
        </button>
        <div className={s.transport}>
          <button className={s.xport} aria-label="Previous">
            <svg viewBox="0 0 24 14" aria-hidden="true" fill="currentColor">
              <path d="M11 0 L0 7 L11 14 Z" />
              <path d="M23 0 L12 7 L23 14 Z" />
            </svg>
          </button>
          <button className={`${s.xport} ${s.play}`} aria-label="Play">
            <svg viewBox="0 0 11 16" aria-hidden="true" fill="currentColor">
              <rect x="0.5" y="0.5" width="3" height="15" rx="1.5" />
              <rect x="7.5" y="0.5" width="3" height="15" rx="1.5" />
            </svg>
          </button>
          <button className={s.xport} aria-label="Next">
            <svg viewBox="0 0 24 14" aria-hidden="true" fill="currentColor">
              <path d="M1 0 L12 7 L1 14 Z" />
              <path d="M13 0 L24 7 L13 14 Z" />
            </svg>
          </button>
        </div>
        <div className={s.volume}>
          <svg className={s.speaker} viewBox="0 0 12 12" aria-hidden="true">
            <path
              d="M0.5 4.5 H2.5 L5 2 V10 L2.5 7.5 H0.5 Z"
              fill="currentColor"
            />
          </svg>
          <div
            ref={sliderRef}
            className={s.slider}
            role="slider"
            tabIndex={0}
            aria-label="Volume"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(volume * 100)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
          >
            <div className={s.sliderFill} style={{ width: volumePct }} />
            <div className={s.sliderThumb} style={{ left: volumePct }} />
          </div>
          <svg
            className={s.speakerHigh}
            viewBox="0 0 16 12"
            aria-hidden="true"
          >
            <path
              d="M0.5 4.5 H2.5 L5 2 V10 L2.5 7.5 H0.5 Z"
              fill="currentColor"
            />
            <path
              d="M7 3.4 C8.4 5 8.4 7 7 8.6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path
              d="M9.2 1.8 C11.6 4 11.6 8 9.2 10.2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div className={s.display}>
        <div className={s.displayInner}>
          <div className={s.npArt}>
            {nowPlaying ? (
              <CoverArt project={nowPlaying} size={44} rounded />
            ) : (
              <div className={s.npArtPlaceholder}>♪</div>
            )}
          </div>
          <div className={s.npBody}>
            <div className={s.npText}>
              <div className={s.trackTitle}>
                {nowPlaying?.title ?? "Hayden Budd"}
              </div>
              <div className={s.trackSub}>
                {nowPlaying ? (
                  <>
                    {nowPlaying.client}
                    {" — "}
                    <em>{nowPlaying.category}</em>
                  </>
                ) : (
                  <>Selected Works — Portfolio</>
                )}
              </div>
            </div>
            <div className={s.npProgressRow}>
              <button className={s.npIconBtn} aria-label="Shuffle">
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
              <span className={s.npTime}>0:14</span>
              <div className={s.progress}>
                <div className={s.progressFill} />
              </div>
              <span className={s.npTime}>
                -{nowPlaying?.duration ?? "2:52"}
              </span>
              <button className={s.npIconBtn} aria-label="Repeat">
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
            </div>
          </div>
          <button className={s.npListBtn} aria-label="Up next">
            <svg viewBox="0 0 16 14" fill="currentColor" aria-hidden="true">
              <circle cx="2" cy="2.5" r="1" />
              <rect x="5" y="1.8" width="9" height="1.4" rx="0.5" />
              <circle cx="2" cy="7" r="1" />
              <rect x="5" y="6.3" width="9" height="1.4" rx="0.5" />
              <circle cx="2" cy="11.5" r="1" />
              <rect x="5" y="10.8" width="9" height="1.4" rx="0.5" />
            </svg>
          </button>
        </div>
      </div>

      <div className={s.right}>
        {showViewToggle && (
          <div className={s.viewToggleWrap}>
            <ViewToggle value={viewMode} onChange={onViewChange} />
          </div>
        )}
        <div className={s.search}>
          <span className={s.searchIcon}>⌕</span>
          <input
            placeholder="Search Library"
            aria-label="Search projects"
          />
        </div>
      </div>
    </header>
  );
}
