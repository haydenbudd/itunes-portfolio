import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import s from "./Lightbox.module.css";
import type { PhotoImage, Video } from "../../types/media";
import { videoEmbedUrl } from "../../types/media";

type LightboxProps =
  | {
      kind: "photos";
      title: string;
      images: PhotoImage[];
      startIndex?: number;
      onClose: () => void;
    }
  | { kind: "video"; video: Video; onClose: () => void };

export function Lightbox(props: LightboxProps) {
  const count = props.kind === "photos" ? props.images.length : 0;
  const [index, setIndex] = useState(
    props.kind === "photos" ? (props.startIndex ?? 0) : 0,
  );

  const onCloseRef = useRef(props.onClose);
  onCloseRef.current = props.onClose;

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => (count ? (i + delta + count) % count : 0));
    },
    [count],
  );

  const isPhotos = props.kind === "photos";
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      else if (isPhotos && e.key === "ArrowRight") go(1);
      else if (isPhotos && e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, isPhotos]);

  const node = (
    <div
      className={s.backdrop}
      onClick={props.onClose}
      role="dialog"
      aria-modal="true"
    >
      <button className={s.close} onClick={props.onClose} aria-label="Close">
        ×
      </button>

      <div className={s.stage} onClick={(e) => e.stopPropagation()}>
        {props.kind === "video" ? (
          <div className={s.videoWrap}>
            <iframe
              className={s.iframe}
              src={videoEmbedUrl(props.video)}
              title={props.video.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <>
            <img
              className={s.photo}
              src={props.images[index].src}
              alt={props.images[index].alt}
              draggable={false}
            />
            {count > 1 && (
              <>
                <button
                  className={`${s.nav} ${s.prev}`}
                  onClick={() => go(-1)}
                  aria-label="Previous photo"
                >
                  ‹
                </button>
                <button
                  className={`${s.nav} ${s.next}`}
                  onClick={() => go(1)}
                  aria-label="Next photo"
                >
                  ›
                </button>
              </>
            )}
          </>
        )}
      </div>

      <div className={s.caption}>
        {props.kind === "video" ? (
          <span>
            <strong>{props.video.title}</strong>
            {props.video.client ? ` — ${props.video.client}` : ""}
          </span>
        ) : (
          <span>
            <strong>{props.title}</strong>
            {props.images[index].alt ? ` — ${props.images[index].alt}` : ""}
            <span className={s.counter}>
              {index + 1} / {count}
            </span>
          </span>
        )}
      </div>
    </div>
  );

  return createPortal(node, document.body);
}
