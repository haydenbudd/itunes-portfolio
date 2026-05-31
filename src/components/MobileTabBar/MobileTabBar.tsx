import s from "./MobileTabBar.module.css";
import type { ViewMode } from "../../types/project";

interface Tab {
  id: ViewMode;
  label: string;
  icon: string;
}

const TABS: Tab[] = [
  { id: "list", label: "List", icon: "≣" },
  { id: "album", label: "Albums", icon: "▦" },
  { id: "coverflow", label: "Cover", icon: "▣" },
  { id: "info", label: "Info", icon: "ⓘ" },
];

interface MobileTabBarProps {
  viewMode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export function MobileTabBar({ viewMode, onChange }: MobileTabBarProps) {
  return (
    <nav className={s.tabbar} aria-label="Views">
      {TABS.map((t) => (
        <button
          key={t.id}
          className={`${s.tab} ${viewMode === t.id ? s.active : ""}`}
          onClick={() => onChange(t.id)}
          aria-pressed={viewMode === t.id}
        >
          <span className={s.icon} aria-hidden="true">
            {t.icon}
          </span>
          <span className={s.label}>{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
