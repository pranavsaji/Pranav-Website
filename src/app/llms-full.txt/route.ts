import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { buildLlmsTxt, BASE } from "@/lib/llms";

export const dynamic = "force-static";

// llms.txt plus the full markdown of every post, so an AI engine can quote Pranav's writing without guessing.
export async function GET() {
  const head = await buildLlmsTxt();
  const posts = getAllPosts()
    .map((p) => {
      const full = getPostBySlug(p.slug);
      return `---\n\n# ${full.title}\n\nURL: ${BASE}/blog/${full.slug}\nPublished: ${full.date}\nAuthor: Pranav Saji\nCategory: ${full.category}\nTags: ${full.tags.join(", ")}\n\n${(full.content ?? "").trim()}\n`;
    })
    .join("\n");

  return new Response(`${head}\n# Full text of every blog post\n\n${posts}`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
