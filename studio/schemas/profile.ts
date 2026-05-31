import { defineType, defineField, defineArrayMember } from "sanity";

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  // Singleton — only one document of this type should exist.
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Role / Title", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 5 }),
    defineField({
      name: "stats",
      title: "Stats",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "stat",
          fields: [
            defineField({ name: "value", title: "Value", type: "string" }),
            defineField({ name: "label", title: "Label", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "experience",
      title: "Experience",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "role",
          fields: [
            defineField({ name: "title", title: "Job Title", type: "string" }),
            defineField({ name: "org", title: "Organisation", type: "string" }),
            defineField({ name: "span", title: "Date Range", type: "string", description: "e.g. 2025 – Present" }),
            defineField({ name: "blurb", title: "Description", type: "text", rows: 3 }),
            defineField({ name: "current", title: "Current role?", type: "boolean" }),
          ],
          preview: { select: { title: "title", subtitle: "org" } },
        }),
      ],
    }),
    defineField({ name: "skills", title: "Skills", type: "array", of: [{ type: "string" }] }),
    defineField({
      name: "education",
      title: "Education",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "edu",
          fields: [
            defineField({ name: "title", title: "School / Org", type: "string" }),
            defineField({ name: "detail", title: "Credential / Year", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "contact",
      title: "Contact",
      type: "object",
      fields: [
        defineField({ name: "email", title: "Email", type: "string" }),
        defineField({ name: "phone", title: "Phone", type: "string" }),
        defineField({ name: "website", title: "Website (no https://)", type: "string" }),
        defineField({ name: "linkedin", title: "LinkedIn (no https://)", type: "string" }),
      ],
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "role" },
  },
});
