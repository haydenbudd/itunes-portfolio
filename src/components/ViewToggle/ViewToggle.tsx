import s from "./ViewToggle.module.css";
import type { ViewMode } from "../../types/project";

interface Option {
  id: ViewMode;
  label: string;
  icon: React.ReactNode;
}

const OPTIONS: Option[] = [
  { id: "list", label: "List", icon: <ListIcon /> },
  { id: "album", label: "Album List", icon: <AlbumIcon /> },
  { id: "coverflow", label: "Cover Flow", icon: <CoverFlowIcon /> },
  { id: "info", label: "Info", icon: <InfoIcon /> },
];

interface ViewToggleProps {
  value: ViewMode;
  onChange: (v: ViewMode) => void;
}

export function ViewToggle({ value, onChange }: ViewToggleProps) {
  return (
    <div className={s.pill} role="tablist" aria-label="View mode">
      {OPTIONS.map((o) => (
        <button
          key={o.id}
          role="tab"
          aria-selected={value === o.id}
          aria-label={o.label}
          className={`${s.btn} ${value === o.id ? s.active : ""}`}
          onClick={() => onChange(o.id)}
          title={o.label}
        >
          {o.icon}
        </button>
      ))}
    </div>
  );
}

function ListIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
      <g fill="currentColor">
        <rect x="0" y="1" width="3" height="2" />
        <rect x="5" y="1" width="11" height="2" />
        <rect x="0" y="5" width="3" height="2" />
        <rect x="5" y="5" width="11" height="2" />
        <rect x="0" y="9" width="3" height="2" />
        <rect x="5" y="9" width="11" height="2" />
      </g>
    </svg>
  );
}

function AlbumIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
      <g fill="currentColor">
        <rect x="0" y="0" width="5" height="5" />
        <rect x="7" y="1" width="9" height="1.5" />
        <rect x="7" y="3.5" width="6" height="1.2" />
        <rect x="0" y="7" width="5" height="5" />
        <rect x="7" y="8" width="9" height="1.5" />
        <rect x="7" y="10.5" width="6" height="1.2" />
      </g>
    </svg>
  );
}

function CoverFlowIcon() {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
      <g fill="currentColor">
        <rect x="0" y="3" width="3" height="6" opacity="0.45" />
        <rect x="4" y="2" width="4" height="8" opacity="0.7" />
        <rect x="9" y="0" width="6" height="12" />
        <rect x="16" y="3" width="2" height="6" opacity="0.45" />
      </g>
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="7" cy="7" r="6" />
      </g>
      <g fill="currentColor">
        <rect x="6.3" y="5.5" width="1.4" height="4.8" />
        <rect x="6.3" y="3.2" width="1.4" height="1.4" />
      </g>
    </svg>
  );
}
