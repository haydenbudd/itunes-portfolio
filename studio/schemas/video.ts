import { defineType, defineField } from "sanity";

export const video = defineType({
  name: "video",
  title: "Video",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "client", title: "Client", type: "string" }),
    defineField({ name: "year", title: "Year", type: "number", validation: (r) => r.required().integer() }),
    defineField({ name: "category", title: "Category", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      options: { list: ["youtube", "vimeo"], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "videoId", title: "Video ID", type: "string", description: "The YouTube or Vimeo video ID (not the full URL)", validation: (r) => r.required() }),
    defineField({ name: "thumbnail", title: "Custom Thumbnail", type: "image", options: { hotspot: true } }),
    defineField({ name: "orderRank", title: "Order", type: "number" }),
  ],
  preview: {
    select: { title: "title", subtitle: "platform" },
  },
});
