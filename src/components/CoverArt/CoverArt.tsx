import s from "./CoverArt.module.css";
import type { CoverSubject } from "../../types/media";
import { hashHue, initials } from "../../utils/format";

interface CoverArtProps {
  project: CoverSubject;
  size?: number;
  rounded?: boolean;
}

export function CoverArt({ project, size = 180, rounded = false }: CoverArtProps) {
  const hue = hashHue(project.id);
  const init = initials(project.title);
  const style: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: rounded ? 4 : 0,
    background: project.coverImage
      ? undefined
      : `linear-gradient(135deg, hsl(${hue} 55% 48%), hsl(${(hue + 40) % 360} 60% 28%))`,
  };

  return (
    <div className={s.cover} style={style} data-cover-id={project.id}>
      {project.coverImage ? (
        <img
          src={project.coverImage}
          alt={project.title}
          draggable={false}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <>
          <div
            className={s.grain}
            style={{
              background: `radial-gradient(circle at 20% 15%, rgba(255,255,255,0.35), transparent 55%),
                           radial-gradient(circle at 80% 90%, rgba(0,0,0,0.35), transparent 55%)`,
            }}
          />
          <div className={s.initial} style={{ fontSize: size * 0.38 }}>
            {init}
          </div>
          <div className={s.sheen} />
          <div className={s.caption}>{project.title}</div>
        </>
      )}
    </div>
  );
}
