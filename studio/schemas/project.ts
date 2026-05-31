import { defineType, defineField } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "client", title: "Client", type: "string", validation: (r) => r.required() }),
    defineField({ name: "year", title: "Year", type: "number", validation: (r) => r.required().integer().min(2000).max(2100) }),
    defineField({ name: "category", title: "Category", type: "string", validation: (r) => r.required() }),
    defineField({ name: "tags", title: "Tags", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "coverImage", title: "Cover Image", type: "image", options: { hotspot: true } }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4 }),
    defineField({ name: "link", title: "Link URL", type: "url" }),
    defineField({ name: "rating", title: "Rating (1–5)", type: "number", validation: (r) => r.integer().min(1).max(5) }),
    defineField({ name: "plays", title: "Plays / Reach", type: "number", validation: (r) => r.integer().min(0) }),
    defineField({ name: "duration", title: "Duration (m:ss)", type: "string" }),
    defineField({ name: "orderRank", title: "Order", type: "number" }),
  ],
  preview: {
    select: { title: "title", subtitle: "client", media: "coverImage" },
  },
});
