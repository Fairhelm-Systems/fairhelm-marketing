import { blogPosts } from "@fairhelm/squarecampus-content/blog/posts";
import { SQUARECAMPUS_ORIGIN, squarecampusBlogPath } from "@fairhelm/config/urls";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Fairhelm Journal",
    "",
    "> Practical school operations guides for Indian schools and trusts.",
    "",
    "## SquareCampus guides",
    "",
    ...blogPosts.map((post) => `- [${post.title}](${SQUARECAMPUS_ORIGIN + squarecampusBlogPath(post.slug)}): ${post.summary}`),
  ];
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
