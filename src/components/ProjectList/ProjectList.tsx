import s from "./ProjectList.module.css";
import type { Project, SortKey, SortState } from "../../types/project";
import { Stars } from "../Stars/Stars";
import { formatPlays } from "../../utils/format";

interface Column {
  key: SortKey;
  label: string;
  align?: "left" | "right" | "center";
  width?: string;
}

const COLUMNS: Column[] = [
  { key: "title", label: "Name", width: "minmax(180px, 2fr)" },
  { key: "client", label: "Client", width: "minmax(120px, 1.3fr)" },
  { key: "year", label: "Year", width: "70px", align: "center" },
  { key: "category", label: "Category", width: "minmax(120px, 1fr)" },
  { key: "rating", label: "Rating", width: "90px", align: "center" },
  { key: "plays", label: "Plays", width: "80px", align: "right" },
];

interface ProjectListProps {
  projects: Project[];
  sort: SortState;
  onSort: (key: SortKey) => void;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onOpen: (id: string) => void;
}

export function ProjectList({
  projects,
  sort,
  onSort,
  selectedId,
  onSelect,
  onOpen,
}: ProjectListProps) {
  const gridTemplate = COLUMNS.map((c) => c.width ?? "1fr").join(" ");

  return (
    <div className={s.wrap}>
      <div
        className={s.header}
        style={{ gridTemplateColumns: gridTemplate }}
        role="row"
      >
        {COLUMNS.map((c) => (
          <button
            key={c.key}
            className={`${s.th} ${s[`align-${c.align ?? "left"}`]} ${
              sort.key === c.key ? s.sorted : ""
            }`}
            onClick={() => onSort(c.key)}
            role="columnheader"
            aria-sort={
              sort.key === c.key
                ? sort.dir === "asc"
                  ? "ascending"
                  : "descending"
                : "none"
            }
          >
            <span>{c.label}</span>
            {sort.key === c.key && (
              <span className={s.sortIcon} aria-hidden="true">
                {sort.dir === "asc" ? "▲" : "▼"}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className={s.body} role="rowgroup">
        {projects.map((p, i) => {
          const selected = p.id === selectedId;
          return (
            <div
              key={p.id}
              className={`${s.row} ${i % 2 === 1 ? s.alt : ""} ${
                selected ? s.selected : ""
              }`}
              style={{ gridTemplateColumns: gridTemplate }}
              role="row"
              aria-selected={selected}
              onClick={() => onSelect(p.id)}
              onDoubleClick={() => onOpen(p.id)}
            >
              <div className={s.cell}>
                <span className={s.note}>♪</span>
                <span className={s.title}>{p.title}</span>
              </div>
              <div className={s.cell}>{p.client}</div>
              <div className={`${s.cell} ${s["align-center"]}`}>{p.year}</div>
              <div className={s.cell}>{p.category}</div>
              <div className={`${s.cell} ${s["align-center"]}`}>
                <Stars value={p.rating} />
              </div>
              <div className={`${s.cell} ${s["align-right"]}`}>
                {formatPlays(p.plays)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
