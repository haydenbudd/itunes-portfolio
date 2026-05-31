/**
 * fetch-content.mjs
 * Build-time script: fetches all content from Sanity and writes it as static JSON
 * into src/data/, which the Vite app imports at build time.
 *
 * Run: node scripts/fetch-content.mjs
 * Auto-runs as "prebuild" (see package.json).
 *
 * Required env vars (set in .env or Vercel project settings):
 *   SANITY_PROJECT_ID   — your Sanity project ID
 *   SANITY_DATASET      — usually "production"
 *   SANITY_READ_TOKEN   — only needed if dataset is private
 */

import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import { writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { config } from "dotenv";

config(); // load .env

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA_DIR = join(ROOT, "src", "data");

const PROJECT_ID = process.env.SANITY_PROJECT_ID;
const DATASET = process.env.SANITY_DATASET ?? "production";
const TOKEN = process.env.SANITY_READ_TOKEN;

if (!PROJECT_ID) {
  console.warn(
    "⚠️  SANITY_PROJECT_ID not set — skipping content fetch. Committed JSON will be used.",
  );
  process.exit(0);
}

const client = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: "2024-01-01",
  useCdn: false,
  ...(TOKEN ? { token: TOKEN } : {}),
});

const builder = imageUrlBuilder(client);
const urlFor = (source) =>
  source
    ? builder.image(source).auto("format").fit("max").width(1400).url()
    : null;
const thumbFor = (source, size = 800) =>
  source
    ? builder.image(source).auto("format").fit("crop").width(size).height(size).url()
    : null;

// ─── Projects ────────────────────────────────────────────────────────────────
const rawProjects = await client.fetch(
  `*[_type == "project"] | order(orderRank asc, year desc) {
    "id": _id,
    title, client, year, category,
    "tags": coalesce(tags, []),
    "coverImage": coverImage.asset,
    description,
    link,
    "rating": coalesce(rating, 3),
    "plays": coalesce(plays, 0),
    "duration": coalesce(duration, "3:00")
  }`,
);
const projects = rawProjects.map((p) => ({
  ...p,
  coverImage: thumbFor(p.coverImage),
}));
writeFileSync(join(DATA_DIR, "projects.json"), JSON.stringify(projects, null, 2));
console.log(`✓  projects.json  (${projects.length} items)`);

// ─── Photo Galleries ─────────────────────────────────────────────────────────
const rawPhotos = await client.fetch(
  `*[_type == "photoGallery"] | order(orderRank asc, year desc) {
    "id": _id,
    title, year, category, description,
    "coverImage": coverImage.asset,
    "images": coalesce(images[]{
      "src": image.asset,
      "alt": coalesce(alt, "")
    }, [])
  }`,
);
const photos = rawPhotos.map((g) => ({
  ...g,
  coverImage: thumbFor(g.coverImage),
  images: g.images.map((img) => ({
    src: urlFor(img.src),
    alt: img.alt,
  })),
}));
writeFileSync(join(DATA_DIR, "photos.json"), JSON.stringify(photos, null, 2));
console.log(`✓  photos.json    (${photos.length} galleries)`);

// ─── Videos ──────────────────────────────────────────────────────────────────
const rawVideos = await client.fetch(
  `*[_type == "video"] | order(orderRank asc, year desc) {
    "id": _id,
    title, client, year, category, description,
    platform, videoId,
    "thumbnail": thumbnail.asset
  }`,
);
const videos = rawVideos.map((v) => ({
  ...v,
  thumbnail: thumbFor(v.thumbnail, 960) ?? null,
}));
writeFileSync(join(DATA_DIR, "videos.json"), JSON.stringify(videos, null, 2));
console.log(`✓  videos.json    (${videos.length} items)`);

// ─── Profile ─────────────────────────────────────────────────────────────────
const rawProfile = await client.fetch(
  `*[_type == "profile"][0] {
    name, role, location, tagline, summary,
    "stats": coalesce(stats[]{ value, label }, []),
    "experience": coalesce(experience[]{ title, org, span, blurb, current }, []),
    "skills": coalesce(skills, []),
    "education": coalesce(education[]{ title, detail }, []),
    "contact": contact{ email, phone, website, linkedin }
  }`,
);
if (rawProfile) {
  writeFileSync(
    join(DATA_DIR, "profile.json"),
    JSON.stringify(rawProfile, null, 2),
  );
  console.log("✓  profile.json");
} else {
  console.warn("⚠️  No profile document found in Sanity — profile.json unchanged.");
}

console.log("✅ Content fetch complete.");
