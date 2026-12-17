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

/** 碎碎念短文：按分类或所在目录识别，避免个别文章 categories 留空时漏判。 */
export function isMurmurPost(post: Awaited<ReturnType<typeof getPublishedPosts>>[number]) {
  return post.data.categories.includes("碎碎念") || post.id.split("/")[0] === "碎碎念";
}

/** 标题统一取值：无 title（或为空白）时返回空串，调用方不应把它渲染成标题。 */
export function getPostTitle(post: Awaited<ReturnType<typeof getPublishedPosts>>[number]) {
  return (post.data.title || "").trim();
}

/** 无标题文章的替代显示文本：取正文首句摘要，截断以避免列表过长。 */
export function getPostFallbackLabel(post: Awaited<ReturnType<typeof getPublishedPosts>>[number], limit = 24) {
  const text = getPlainText(post.body);
  return text.length > limit ? `${text.slice(0, limit)}…` : text;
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
