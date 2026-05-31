import { useState } from "react";
import s from "./VideoGrid.module.css";
import type { Video } from "../../types/media";
import { derivedThumbnail } from "../../types/media";
import { CoverArt } from "../CoverArt/CoverArt";
import { Lightbox } from "../Lightbox/Lightbox";

interface VideoGridProps {
  videos: Video[];
}

export function VideoGrid({ videos }: VideoGridProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = videos.find((v) => v.id === openId) ?? null;

  if (videos.length === 0) {
    return (
      <div className={s.wrap}>
        <div className={s.empty}>No videos yet.</div>
      </div>
    );
  }

  return (
    <div className={s.wrap}>
      <div className={s.grid}>
        {videos.map((v) => {
          const thumb = derivedThumbnail(v);
          return (
            <button
              key={v.id}
              className={s.tile}
              onClick={() => setOpenId(v.id)}
              aria-label={`Play ${v.title}`}
            >
              <div className={s.frame}>
                {thumb ? (
                  <img
                    className={s.thumb}
                    src={thumb}
                    alt={v.title}
                    loading="lazy"
                  />
                ) : (
                  <CoverArt
                    project={{ id: v.id, title: v.title, coverImage: null }}
                    size={240}
                  />
                )}
                <span className={s.play} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22">
                    <path d="M8 5v14l11-7z" fill="currentColor" />
                  </svg>
                </span>
              </div>
              <div className={s.meta}>
                <div className={s.title}>{v.title}</div>
                <div className={s.sub}>
                  {v.client ? `${v.client} · ` : ""}
                  {v.category} · {v.year}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {open && (
        <Lightbox kind="video" video={open} onClose={() => setOpenId(null)} />
      )}
    </div>
  );
}
