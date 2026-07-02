/**
 * fetch-content.mjs
 * Build-time script: fetches all content from Sanity and writes it as static JSON
 * into src/data/, which the Vite app imports at build time.
 *
 * Run: node scripts/fetch-content.mjs
 * Auto-runs as "prebuild" (see package.json).
 *
 * Resilience: if SANITY_PROJECT_ID is unset, or the fetch fails (e.g. a transient
 * outage), the script logs and exits 0 so the build proceeds with the committed
 * JSON (last-known-good content) instead of failing the deploy.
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

// Pass the full image object (asset + crop + hotspot) so the editor's crop and
// focal point are respected. Returns null for missing images.
const fullImage = (img) =>
  img ? builder.image(img).auto("format").fit("max").width(1400).url() : null;

// Responsive candidates for lightbox photos — mobile pulls ~600px instead of 1400px.
const SRCSET_WIDTHS = [600, 900, 1400];
const imageSrcSet = (img) =>
  img
    ? SRCSET_WIDTHS.map(
        (w) =>
          `${builder.image(img).auto("format").fit("max").width(w).url()} ${w}w`,
      ).join(", ")
    : undefined;

const squareThumb = (img, size = 800) =>
  img
    ? builder.image(img).auto("format").fit("crop").width(size).height(size).url()
    : null;

const wideThumb = (img, w = 960) =>
  img
    ? builder
        .image(img)
        .auto("format")
        .fit("crop")
        .width(w)
        .height(Math.round((w * 9) / 16))
        .url()
    : null;

const write = (name, data) => {
  writeFileSync(join(DATA_DIR, name), JSON.stringify(data, null, 2));
};

async function main() {
  // ─── Projects ──────────────────────────────────────────────────────────────
  const rawProjects = await client.fetch(
    `*[_type == "project"] | order(orderRank asc, year desc) {
      "id": _id,
      title, client, year, category,
      "tags": coalesce(tags, []),
      coverImage,
      description,
      link,
      "rating": coalesce(rating, 3),
      "plays": coalesce(plays, 0),
      "duration": coalesce(duration, "3:00")
    }`,
  );
  write(
    "projects.json",
    rawProjects.map((p) => ({ ...p, coverImage: squareThumb(p.coverImage) })),
  );
  console.log(`✓  projects.json  (${rawProjects.length} items)`);

  // ─── Photo Galleries ─────────────────────────────────────────────────────────
  const rawPhotos = await client.fetch(
    `*[_type == "photoGallery"] | order(orderRank asc, year desc) {
      "id": _id,
      title, year, category, description,
      coverImage,
      "images": coalesce(images[]{ image, "alt": coalesce(alt, "") }, [])
    }`,
  );
  write(
    "photos.json",
    rawPhotos.map((g) => ({
      ...g,
      coverImage: squareThumb(g.coverImage),
      images: g.images.map((img) => ({
        src: fullImage(img.image),
        srcSet: imageSrcSet(img.image),
        alt: img.alt,
      })),
    })),
  );
  console.log(`✓  photos.json    (${rawPhotos.length} galleries)`);

  // ─── Videos ──────────────────────────────────────────────────────────────────
  const rawVideos = await client.fetch(
    `*[_type == "video"] | order(orderRank asc, year desc) {
      "id": _id,
      title, client, year, category, description,
      platform, videoId,
      thumbnail
    }`,
  );
  write(
    "videos.json",
    rawVideos.map((v) => ({ ...v, thumbnail: wideThumb(v.thumbnail) })),
  );
  console.log(`✓  videos.json    (${rawVideos.length} items)`);

  // ─── Profile (singleton) ─────────────────────────────────────────────────────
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
    write("profile.json", rawProfile);
    console.log("✓  profile.json");
  } else {
    console.warn("⚠️  No profile document found — profile.json unchanged.");
  }

  console.log("✅ Content fetch complete.");
}

main().catch((err) => {
  console.error("⚠️  Content fetch failed — keeping committed JSON:\n", err.message);
  process.exit(0); // resilient: don't fail the deploy on a transient fetch error
});
