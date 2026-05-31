export interface Project {
  id: string;
  title: string;
  client: string;
  year: number;
  category: string;
  tags: string[];
  coverImage: string | null;
  description: string;
  link: string | null;
  rating: number;
  plays: number;
  duration: string;
}

export type ViewMode = "list" | "album" | "coverflow" | "info";

export type SortKey = "title" | "client" | "year" | "category" | "rating" | "plays";
export type SortDir = "asc" | "desc";
export interface SortState {
  key: SortKey;
  dir: SortDir;
}

export interface LibraryItem {
  id: string;
  label: string;
  icon: string;
}

export interface LibrarySection {
  id: string;
  header: string;
  items: LibraryItem[];
}
