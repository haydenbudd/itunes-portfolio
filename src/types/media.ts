// Visuals content types — photography galleries and video links.
// These are generated into src/data/{photos,videos}.json by the build-time
// Sanity fetch (scripts/fetch-content.mjs); the committed JSON doubles as the
// offline/dev fallback.

export interface PhotoImage {
  src: string;
  alt: string;
  /** Optional responsive candidates (emitted by the Sanity fetch script). */
  srcSet?: string;
  width?: number;
  height?: number;
}

export interface PhotoGallery {
  id: string;
  title: string;
  year: number;
  category: string;
  description: string;
  coverImage: string | null;
  images: PhotoImage[];
}

export type VideoPlatform = "youtube" | "vimeo";

export interface Video {
  id: string;
  title: string;
  client?: string;
  year: number;
  category: string;
  description: string;
  platform: VideoPlatform;
  videoId: string;
  thumbnail: string | null;
}

/**
 * Minimal shape needed by <CoverArt> to render a gradient + initials fallback.
 * Project, PhotoGallery, and Video all structurally satisfy this.
 */
export interface CoverSubject {
  id: string;
  title: string;
  coverImage: string | null;
}

/** Build the embed URL for a video's platform. */
export function videoEmbedUrl(video: Video): string {
  if (video.platform === "vimeo") {
    return `https://player.vimeo.com/video/${video.videoId}?byline=0&portrait=0`;
  }
  return `https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0&modestbranding=1`;
}

/** Derive a thumbnail when none is provided (YouTube only; else null). */
export function derivedThumbnail(video: Video): string | null {
  if (video.thumbnail) return video.thumbnail;
  if (video.platform === "youtube") {
    return `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;
  }
  return null;
}
