import { useEffect, useRef } from "react";
import s from "./CoverFlow.module.css";
import type { Project } from "../../types/project";
import { CoverArt } from "../CoverArt/CoverArt";
import { Stars } from "../Stars/Stars";
import { useKeyboardNav } from "../../hooks/useKeyboardNav";

interface CoverFlowProps {
  projects: Project[];
  focusedIndex: number;
  onFocus: (index: number) => void;
  onOpen: () => void;
  enabled: boolean;
}

const VISIBLE_RADIUS = 3;
const CARD_STEP = 130;
const SIDE_DEPTH = -140;
const SIDE_ROTATION = 62;

export function CoverFlow({
  projects,
  focusedIndex,
  onFocus,
  onOpen,
  enabled,
}: CoverFlowProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useKeyboardNav({
    enabled,
    onPrev: () => onFocus(Math.max(0, focusedIndex - 1)),
    onNext: () => onFocus(Math.min(projects.length - 1, focusedIndex + 1)),
    onEnter: onOpen,
  });

  useEffect(() => {
    if (!enabled) return;
    stageRef.current?.focus({ preventScroll: true });
  }, [enabled]);

  const current = projects[focusedIndex];

  return (
    <div
      className={s.stage}
      ref={stageRef}
      tabIndex={0}
      role="region"
      aria-label="Cover Flow"
    >
      <div className={s.track}>
        {projects.map((p, i) => {
          const offset = i - focusedIndex;
          const abs = Math.abs(offset);
          if (abs > VISIBLE_RADIUS) return null;

          const translateX = offset * CARD_STEP;
          const rotateY =
            offset === 0 ? 0 : offset > 0 ? -SIDE_ROTATION : SIDE_ROTATION;
          const translateZ = offset === 0 ? 0 : SIDE_DEPTH;
          const zIndex = 100 - abs;
          const opacity = 1 - abs * 0.12;

          return (
            <button
              key={p.id}
              className={`${s.card} ${offset === 0 ? s.active : ""}`}
              style={{
                transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg)`,
                zIndex,
                opacity,
              }}
              onClick={() => (offset === 0 ? onOpen() : onFocus(i))}
              aria-label={`${p.title}${offset === 0 ? " (focused)" : ""}`}
              tabIndex={offset === 0 ? 0 : -1}
            >
              <div className={s.art}>
                <CoverArt project={p} size={240} />
              </div>
              <div className={s.reflection} aria-hidden="true">
                <CoverArt project={p} size={240} />
              </div>
            </button>
          );
        })}
      </div>

      <div className={s.caption}>
        {current ? (
          <>
            <div className={s.capTitle}>{current.title}</div>
            <div className={s.capSub}>
              {current.client} — <em>{current.category}</em> — {current.year}
            </div>
            <div className={s.capStars}>
              <Stars value={current.rating} />
            </div>
          </>
        ) : null}
      </div>

      <div className={s.hint}>
        <span className={s.key}>◀</span>
        <span className={s.key}>▶</span>
        <span className={s.hintText}>Navigate</span>
        <span className={s.sep}>•</span>
        <span className={s.key}>↵</span>
        <span className={s.hintText}>Open</span>
      </div>
    </div>
  );
}
