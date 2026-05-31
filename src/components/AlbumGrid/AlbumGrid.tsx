import s from "./AlbumGrid.module.css";
import type { Project } from "../../types/project";
import { CoverArt } from "../CoverArt/CoverArt";
import { Stars } from "../Stars/Stars";

interface AlbumGridProps {
  projects: Project[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onOpen: (id: string) => void;
}

export function AlbumGrid({
  projects,
  selectedId,
  onSelect,
  onOpen,
}: AlbumGridProps) {
  return (
    <div className={s.wrap}>
      <div className={s.grid}>
        {projects.map((p) => (
          <button
            key={p.id}
            className={`${s.tile} ${p.id === selectedId ? s.selected : ""}`}
            onClick={() => onSelect(p.id)}
            onDoubleClick={() => onOpen(p.id)}
          >
            <div className={s.frame}>
              <CoverArt project={p} size={180} />
            </div>
            <div className={s.meta}>
              <div className={s.title}>{p.title}</div>
              <div className={s.client}>{p.client}</div>
              <div className={s.stars}>
                <Stars value={p.rating} />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
