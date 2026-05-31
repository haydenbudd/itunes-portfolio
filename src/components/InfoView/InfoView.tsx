import s from "./InfoView.module.css";
import type { Project } from "../../types/project";
import { CoverArt } from "../CoverArt/CoverArt";
import { Stars } from "../Stars/Stars";
import { formatPlays } from "../../utils/format";

interface InfoViewProps {
  project: Project | null;
}

export function InfoView({ project }: InfoViewProps) {
  if (!project) {
    return (
      <div className={s.wrap}>
        <div className={s.empty}>Select a project to see details.</div>
      </div>
    );
  }

  return (
    <div className={s.wrap}>
      <div className={s.art}>
        <CoverArt project={project} size={260} />
      </div>
      <div className={s.body}>
        <h1 className={s.title}>{project.title}</h1>
        <div className={s.sub}>
          {project.client} — <em>{project.category}</em> — {project.year}
        </div>
        <div className={s.stars}>
          <Stars value={project.rating} />
          <span className={s.plays}>{formatPlays(project.plays)} plays</span>
        </div>

        <p className={s.desc}>{project.description}</p>

        <dl className={s.grid}>
          <dt>Year</dt>
          <dd>{project.year}</dd>
          <dt>Category</dt>
          <dd>{project.category}</dd>
          <dt>Client</dt>
          <dd>{project.client}</dd>
          <dt>Duration</dt>
          <dd>{project.duration}</dd>
          <dt>Tags</dt>
          <dd>
            <div className={s.tags}>
              {project.tags.map((t) => (
                <span key={t} className={s.tag}>
                  {t}
                </span>
              ))}
            </div>
          </dd>
          {project.link && (
            <>
              <dt>Link</dt>
              <dd>
                <a href={project.link} target="_blank" rel="noreferrer">
                  {project.link.replace(/^https?:\/\//, "")}
                </a>
              </dd>
            </>
          )}
        </dl>
      </div>
    </div>
  );
}
