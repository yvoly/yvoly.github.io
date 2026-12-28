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
    // 碎碎念类短文不写 title；YAML 的 `title:` 会被解析为 null，
    // 需先归一为空串，避免 z.coerce.string() 把 null 变成字符串 "null"。
    title: z.preprocess((value) => (value == null ? "" : value), z.coerce.string()).default(""),
    // 手机端同步的 Markdown 可能写纯数字 slug（YAML 会解析为 number），统一归一化为字符串。
    slug: z.preprocess(
      (value) => (value == null || value === "" ? null : String(value)),
      z.string().nullable().optional(),
    ),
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
