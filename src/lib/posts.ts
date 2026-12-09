import { getCollection } from "astro:content";

export async function getPublishedPosts() {
  const posts = await getCollection("posts", ({ data }) => !data.draft && Boolean(data.date));
  return posts.sort((a, b) => b.data.date!.getTime() - a.data.date!.getTime());
}

export function getPostSlug(post: Awaited<ReturnType<typeof getPublishedPosts>>[number]) {
  const value = post.data.slug?.trim() || post.id.split("/").pop()?.replace(/\.md$/, "") || post.id;
  return value.toLowerCase();
}

export function getPostPath(post: Awaited<ReturnType<typeof getPublishedPosts>>[number]) {
  return `/post/${getPostSlug(post)}/`;
}

export function getWordCount(text: string) {
  return (text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]|[\p{L}\p{N}]+/gu) || []).length;
}

export function getPlainText(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(/[#>*_~`|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function countTerms(posts: Awaited<ReturnType<typeof getPublishedPosts>>, field: "categories" | "tags") {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const term of new Set(post.data[field])) {
      counts.set(term, (counts.get(term) || 0) + 1);
    }
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"));
}

export function termPath(type: "categories" | "tags", term: string) {
  return `/${type}/${encodeURIComponent(term.toLowerCase())}/`;
}
