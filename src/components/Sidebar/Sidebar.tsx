import s from "./Sidebar.module.css";
import type { LibrarySection } from "../../types/project";

interface SidebarProps {
  sections: LibrarySection[];
  selectedId: string;
  onSelect: (id: string) => void;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ sections, selectedId, onSelect, open, onClose }: SidebarProps) {
  return (
    <>
      <aside className={`${s.sidebar} ${open ? s.open : ""}`} aria-label="Library">
        <div className={s.inner}>
          {sections.map((section) => (
            <div key={section.id} className={s.section}>
              <div className={s.header}>{section.header}</div>
              <ul className={s.list}>
                {section.items.map((item) => {
                  const selected = item.id === selectedId;
                  return (
                    <li key={item.id}>
                      <button
                        className={`${s.item} ${selected ? s.selected : ""}`}
                        onClick={() => {
                          onSelect(item.id);
                          onClose();
                        }}
                      >
                        <span className={s.icon} aria-hidden="true">
                          {item.icon}
                        </span>
                        <span className={s.label}>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </aside>
      {open && <div className={s.scrim} onClick={onClose} aria-hidden="true" />}
    </>
  );
}
