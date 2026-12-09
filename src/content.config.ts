import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const stringList = z.preprocess(
  (value) => (Array.isArray(value) ? value.filter((item) => typeof item === "string") : []),
  z.array(z.string()),
);

const dateValue = z.preprocess(
  (value) => (value === "" ? null : value),
  z.coerce.date().nullable().optional(),
);

const posts = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./content/post",
  }),
  schema: z.object({
    title: z.coerce.string(),
    slug: z.string().nullable().optional(),
    description: z.string().nullable().optional(),
    date: dateValue,
    categories: stringList,
    tags: stringList,
    image: z.string().nullable().optional(),
    comments: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
