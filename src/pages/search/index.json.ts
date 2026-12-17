import type { APIRoute } from "astro";
import { getPlainText, getPostFallbackLabel, getPostPath, getPostTitle, getPublishedPosts } from "../../lib/posts";

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const items = posts.map((post) => ({
    title: getPostTitle(post) || getPostFallbackLabel(post, 18),
    permalink: getPostPath(post),
    content: getPlainText(post.body),
    tags: post.data.tags,
  }));
  return new Response(JSON.stringify(items), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
