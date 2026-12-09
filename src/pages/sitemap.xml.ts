import type { APIRoute } from "astro";
import { getPostPath, getPublishedPosts, termPath } from "../lib/posts";

const site = "https://yvoly.github.io";

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const paths = [
    "/",
    "/about/",
    "/archives/",
    "/categories/",
    "/tags/",
    "/search/",
    "/stats/",
    ...posts.map(getPostPath),
    ...new Set(posts.flatMap((post) => post.data.categories.map((term) => termPath("categories", term)))),
    ...new Set(posts.flatMap((post) => post.data.tags.map((term) => termPath("tags", term)))),
  ];
  const urls = paths.map((path) => `<url><loc>${site}${path}</loc></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
