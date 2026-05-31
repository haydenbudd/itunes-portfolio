import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";

export default defineConfig({
  name: "hayden-budd-portfolio",
  title: "Hayden Budd — Portfolio",

  // ⚠️  Fill these in after running `sanity init` (or set via env vars)
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "REPLACE_ME",
  dataset: process.env.SANITY_STUDIO_DATASET || "production",

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // Singleton: Profile — only one document
            S.listItem()
              .title("Profile")
              .id("profile")
              .child(
                S.document()
                  .schemaType("profile")
                  .documentId("profile-singleton"),
              ),
            S.divider(),
            S.documentTypeListItem("project").title("Projects"),
            S.documentTypeListItem("photoGallery").title("Photo Galleries"),
            S.documentTypeListItem("video").title("Videos"),
          ]),
    }),
    visionTool(), // GROQ playground — useful during setup
  ],

  schema: {
    types: schemaTypes,
  },
});
