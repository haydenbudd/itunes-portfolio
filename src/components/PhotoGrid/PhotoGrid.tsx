import { useState } from "react";
import s from "./PhotoGrid.module.css";
import type { PhotoGallery } from "../../types/media";
import { CoverArt } from "../CoverArt/CoverArt";
import { Lightbox } from "../Lightbox/Lightbox";

interface PhotoGridProps {
  galleries: PhotoGallery[];
}

export function PhotoGrid({ galleries }: PhotoGridProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = galleries.find((g) => g.id === openId) ?? null;

  if (galleries.length === 0) {
    return (
      <div className={s.wrap}>
        <div className={s.empty}>No galleries yet.</div>
      </div>
    );
  }

  return (
    <div className={s.wrap}>
      <div className={s.grid}>
        {galleries.map((g) => (
          <button
            key={g.id}
            className={s.tile}
            onClick={() => setOpenId(g.id)}
            aria-label={`Open ${g.title} gallery`}
          >
            <div className={s.frame}>
              <CoverArt project={g} size={220} rounded />
              <span className={s.count}>{g.images.length} photos</span>
            </div>
            <div className={s.meta}>
              <div className={s.title}>{g.title}</div>
              <div className={s.sub}>
                {g.category} · {g.year}
              </div>
            </div>
          </button>
        ))}
      </div>

      {open && (
        <Lightbox
          kind="photos"
          title={open.title}
          images={open.images}
          onClose={() => setOpenId(null)}
        />
      )}
    </div>
  );
}
