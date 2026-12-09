import type { APIRoute } from "astro";
import { getPlainText, getPostPath, getPublishedPosts } from "../../lib/posts";

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const items = posts.map((post) => ({
    title: post.data.title,
    permalink: getPostPath(post),
    content: getPlainText(post.body),
    tags: post.data.tags,
  }));
  return new Response(JSON.stringify(items), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
