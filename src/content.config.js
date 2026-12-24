import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { KINDS } from "./data/kinds.js";

// One folder per project: src/content/projects/<slug>/index.md, with its images next to it.
// A missing or mistyped field stops the build with a message that names the file.
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*/index.md", generateId: ({ entry }) => entry.split("/")[0] }),
  schema: z
    .object({
      name: z.string(),
      kind: z.enum(Object.keys(KINDS)),
      tagline: z.string().max(80),
      description: z.string().min(80).max(160), // what Google shows under the title
      order: z.number().int(),
      featured: z.boolean().default(false),
      tone: z.string().regex(/^#[0-9a-f]{6}$/i), // the colour of the project's sky
      runsOn: z.array(z.string()).min(1),
      stack: z.array(z.string()).min(1),
      category: z.string().optional(), // schema.org applicationCategory, when the kind's default does not fit
      ads: z.boolean().default(false),
      links: z
        .object({
          play: z.url().optional(),
          app: z.url().optional(),
          site: z.url().optional(),
          download: z.url().optional(),
          repo: z.url().optional(),
        })
        .strict()
        .refine((l) => Object.values(l).some(Boolean), "a project needs at least one link"),
    })
    .strict(),
});

export const collections = { projects };
