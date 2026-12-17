import type { APIRoute } from "astro";
import { getPlainText, getPostFallbackLabel, getPostPath, getPostTitle, getPublishedPosts } from "../lib/posts";

const site = "https://yvoly.github.io";
const xmlEscape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const items = posts.map((post) => `
    <item>
      <title>${xmlEscape(getPostTitle(post) || getPostFallbackLabel(post, 18))}</title>
      <link>${site}${getPostPath(post)}</link>
      <guid>${site}${getPostPath(post)}</guid>
      <pubDate>${post.data.date!.toUTCString()}</pubDate>
      <description>${xmlEscape(getPlainText(post.body).slice(0, 300))}</description>
    </item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>胡言乱语</title><link>${site}/</link>
  <description>记录生活、兴趣与折腾。</description><language>zh-cn</language>
  ${items}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
