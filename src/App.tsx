import { lazy, Suspense, useMemo, useState } from "react";
import s from "./App.module.css";
import projectsData from "./data/projects.json";
import photosData from "./data/photos.json";
import videosData from "./data/videos.json";
import type {
  LibrarySection,
  Project,
  SortKey,
  SortState,
  ViewMode,
} from "./types/project";
import type { PhotoGallery, Video } from "./types/media";
import { useSort } from "./hooks/useSort";
import { useMediaQuery } from "./hooks/useMediaQuery";
import { TitleBar } from "./components/TitleBar/TitleBar";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { ProjectList } from "./components/ProjectList/ProjectList";
import { StatusBar } from "./components/StatusBar/StatusBar";
import { MobileTabBar } from "./components/MobileTabBar/MobileTabBar";
import { totalDuration } from "./utils/format";

// Secondary views load on demand — List is the initial view, so everything
// else splits into its own chunk and stays off the critical path.
const AlbumGrid = lazy(() =>
  import("./components/AlbumGrid/AlbumGrid").then((m) => ({ default: m.AlbumGrid })),
);
const CoverFlow = lazy(() =>
  import("./components/CoverFlow/CoverFlow").then((m) => ({ default: m.CoverFlow })),
);
const InfoView = lazy(() =>
  import("./components/InfoView/InfoView").then((m) => ({ default: m.InfoView })),
);
const AboutView = lazy(() =>
  import("./components/AboutView/AboutView").then((m) => ({ default: m.AboutView })),
);
const PhotoGrid = lazy(() =>
  import("./components/PhotoGrid/PhotoGrid").then((m) => ({ default: m.PhotoGrid })),
);
const VideoGrid = lazy(() =>
  import("./components/VideoGrid/VideoGrid").then((m) => ({ default: m.VideoGrid })),
);

const PROJECTS = projectsData as Project[];
const PHOTOS = photosData as PhotoGallery[];
const VIDEOS = videosData as Video[];
const TOTAL_PHOTOS = PHOTOS.reduce((n, g) => n + g.images.length, 0);

const SECTIONS: LibrarySection[] = [
  {
    id: "library",
    header: "Library",
    items: [
      { id: "all", label: "All Work", icon: "♪" },
      { id: "social", label: "Social & Brand", icon: "◆" },
      { id: "film", label: "Photography & Film", icon: "◉" },
      { id: "teaching", label: "Creative Education", icon: "✎" },
    ],
  },
  {
    id: "visuals",
    header: "Visuals",
    items: [
      { id: "photography", label: "Photography", icon: "▦" },
      { id: "videos", label: "Videos", icon: "►" },
    ],
  },
  {
    id: "store",
    header: "Profile",
    items: [
      { id: "about", label: "About", icon: "ⓘ" },
      { id: "contact", label: "Contact", icon: "✉" },
    ],
  },
  {
    id: "playlists",
    header: "Playlists",
    items: [
      { id: "recent", label: "Recently Added", icon: "▸" },
      { id: "top", label: "Top Rated", icon: "★" },
      { id: "most-played", label: "Most Played", icon: "♫" },
      { id: "2025", label: "2025 Releases", icon: "◷" },
    ],
  },
];

const PROFILE_VIEWS = new Set(["about", "contact"]);

function filterProjects(projects: Project[], libId: string): Project[] {
  switch (libId) {
    case "social":
      return projects.filter((p) =>
        /Social|Brand|Interactive|Ops|Campaign/i.test(p.category),
      );
    case "film":
      return projects.filter((p) => /Film|Photo/i.test(p.category));
    case "teaching":
      return projects.filter((p) => /Education|Curriculum/i.test(p.category));
    case "recent":
      return [...projects].sort((a, b) => b.year - a.year).slice(0, 5);
    case "top":
      return projects.filter((p) => p.rating >= 5);
    case "most-played":
      return [...projects].sort((a, b) => b.plays - a.plays).slice(0, 6);
    case "2025":
      return projects.filter((p) => p.year === 2025);
    default:
      return projects;
  }
}

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [selectedLibrary, setSelectedLibrary] = useState<string>("all");
  const [sort, setSort] = useState<SortState>({ key: "year", dir: "desc" });
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(
    PROJECTS[0]?.id ?? null,
  );
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const isNarrow = useMediaQuery("(max-width: 700px)");

  const filtered = useMemo(
    () => filterProjects(PROJECTS, selectedLibrary),
    [selectedLibrary],
  );
  const sorted = useSort(filtered, sort);

  const focused = sorted[focusedIndex] ?? sorted[0] ?? null;
  const selected = sorted.find((p) => p.id === selectedId) ?? focused;
  const nowPlaying =
    viewMode === "coverflow" || viewMode === "info" ? focused : selected;

  const handleSort = (key: SortKey) => {
    setSort((prev) => ({
      key,
      dir: prev.key === key ? (prev.dir === "asc" ? "desc" : "asc") : "asc",
    }));
  };

  const handleOpen = (id: string) => {
    const idx = sorted.findIndex((p) => p.id === id);
    if (idx >= 0) setFocusedIndex(idx);
    setSelectedId(id);
    setViewMode("info");
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
    const idx = sorted.findIndex((p) => p.id === id);
    if (idx >= 0) setFocusedIndex(idx);
  };

  // Switching library/playlist filters changes the visible list — reset the
  // focused/selected item so the highlight never points past the new list.
  const handleLibraryChange = (id: string) => {
    setSelectedLibrary(id);
    setFocusedIndex(0);
    setSelectedId(null);
  };

  const effectiveView: ViewMode =
    isNarrow && viewMode === "coverflow" ? "album" : viewMode;

  const isProfile = PROFILE_VIEWS.has(selectedLibrary);
  const isPhotos = selectedLibrary === "photography";
  const isVideos = selectedLibrary === "videos";
  const isMedia = isPhotos || isVideos;

  const selectedLibItem =
    SECTIONS.flatMap((s) => s.items).find((i) => i.id === selectedLibrary)
      ?.label ?? "All Work";

  const statusSummary = isPhotos
    ? `${PHOTOS.length} galleries, ${TOTAL_PHOTOS} photos`
    : isVideos
      ? `${VIDEOS.length} ${VIDEOS.length === 1 ? "video" : "videos"}`
      : isProfile
        ? "Hayden Budd · Creative Producer + Project Manager"
        : undefined;

  return (
    <div className={s.app}>
      <div className={s.titlebar}>
        <TitleBar
          nowPlaying={nowPlaying}
          onMenuClick={() => setMobileSidebarOpen((v) => !v)}
          viewMode={viewMode}
          onViewChange={setViewMode}
          showViewToggle={!isProfile && !isMedia}
        />
      </div>

      <div className={s.sidebar}>
        <Sidebar
          sections={SECTIONS}
          selectedId={selectedLibrary}
          onSelect={handleLibraryChange}
          open={mobileSidebarOpen}
          onClose={() => setMobileSidebarOpen(false)}
        />
      </div>

      <main className={s.main}>
        <div className={s.toolbar}>
          <div className={s.toolbarLeft}>{selectedLibItem}</div>
        </div>

        <div className={s.viewport}>
          <Suspense fallback={null}>
          {isProfile && (
            <AboutView mode={selectedLibrary as "about" | "contact"} />
          )}
          {isPhotos && <PhotoGrid galleries={PHOTOS} />}
          {isVideos && <VideoGrid videos={VIDEOS} />}
          {!isProfile && !isMedia && effectiveView === "list" && (
            <ProjectList
              projects={sorted}
              sort={sort}
              onSort={handleSort}
              selectedId={selected?.id ?? null}
              onSelect={handleSelect}
              onOpen={handleOpen}
            />
          )}
          {!isProfile && !isMedia && effectiveView === "album" && (
            <AlbumGrid
              projects={sorted}
              selectedId={selected?.id ?? null}
              onSelect={handleSelect}
              onOpen={handleOpen}
            />
          )}
          {!isProfile && !isMedia && effectiveView === "coverflow" && (
            <CoverFlow
              projects={sorted}
              focusedIndex={Math.min(focusedIndex, sorted.length - 1)}
              onFocus={(i) => {
                setFocusedIndex(i);
                setSelectedId(sorted[i]?.id ?? null);
              }}
              onOpen={() => {
                if (sorted[focusedIndex]) handleOpen(sorted[focusedIndex].id);
              }}
              enabled
            />
          )}
          {!isProfile && !isMedia && effectiveView === "info" && (
            <InfoView project={focused} />
          )}
          </Suspense>
        </div>
      </main>

      <div className={s.statusbar}>
        {isNarrow ? (
          <MobileTabBar viewMode={viewMode} onChange={setViewMode} />
        ) : (
          <StatusBar
            count={sorted.length}
            duration={totalDuration(sorted)}
            size="7.42 MB"
            summary={statusSummary}
          />
        )}
      </div>
    </div>
  );
}
