import { z, defineCollection } from "astro:content";
import { glob } from "astro/loaders";


const demosCollections = defineCollection({
  loader: glob({ pattern: "**/[^_]*.mdx", base: "./src/content/demos" }),
  schema: z.object({
    title: z.string(),
  }),
});

export const collections = {
  demos: demosCollections,
};
