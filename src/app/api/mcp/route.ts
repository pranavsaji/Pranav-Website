// MCP server for pranav-saji.com: lets any MCP client (Claude.ai, Claude Desktop, Claude Code, other apps) read the
// writing guide and existing posts, check a draft against the site's quality rules, and submit an article.
//
// Endpoint: https://pranav-saji.com/api/mcp  (Streamable HTTP, stateless)
// Auth: "Authorization: Bearer <MCP_TOKEN>", or "?key=<MCP_URL_TOKEN>" for clients that only take a URL.
// Submitting never writes to main: the post goes to a claude/daily-post-<slug> branch and the publish Action
// (.github/workflows/publish-daily-post.yml) re-checks, builds and publishes it.

import fs from "node:fs";
import path from "node:path";
import { createHash, timingSafeEqual } from "node:crypto";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { checkPost, parsePost } from "@/lib/post-rules.mjs";
import { getAllPosts } from "@/lib/blog";
import { branches, commitToNewBranch, readFile, runPublisher } from "@/lib/github";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const SITE = "https://pranav-saji.com";
const MAX_POST_BYTES = 120_000;

function sameSecret(given: string, expected: string | undefined) {
  if (!expected || !given) return false;
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

// MCP_TOKEN is accepted only in the Authorization header. Clients that can only be given a URL (Claude.ai and Claude
// Desktop custom connectors) use a separate MCP_URL_TOKEN in ?key=, because a URL can land in logs and history; it can
// be rotated on its own without breaking header-based clients, and URL access is off unless it is set.
function authorized(req: Request) {
  const header = req.headers.get("authorization") ?? "";
  if (header.toLowerCase().startsWith("bearer ")) return sameSecret(header.slice(7).trim(), process.env.MCP_TOKEN);
  return sameSecret(new URL(req.url).searchParams.get("key") ?? "", process.env.MCP_URL_TOKEN);
}

function today() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });
}

function text(t: string) {
  return { content: [{ type: "text" as const, text: t }] };
}

function guide() {
  const file = path.join(process.cwd(), "workflows/daily_blog_post.md");
  const sop = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  return `# Writing for pranav-saji.com

Today's date (America/Los_Angeles): ${today()}. Use it as the post date.

You are writing as Pranav Saji: Head of AI Security at Symosis Security, ML consultant, builder of Threatline,
Exorcist 98 and Quartermaster AI, creator of the Pranav Innovates channel. Plain, direct, first person where natural.
Never invent anecdotes, client stories, numbers or quotes.

How to publish through this server:
1. Draft the full markdown file (YAML front matter + body) following the rules below.
2. Call check_post with it. Fix every problem it lists and check again until it returns "ok".
3. Call submit_post. The site's publish workflow re-checks and builds it, and it is live in a few minutes
   (up to 30 if the immediate run could not be started). Use post_status to follow it.

The "Steps" in the daily workflow below describe the scheduled agent's git workflow; through this server, skip the git,
npm and IndexNow steps: submit_post does all of that. The format, sourcing and style rules apply in full.

Template:

---
title: "Specific, searchable title, under 110 characters"
slug: "lowercase-hyphen-slug"
date: "${today()}"
category: "AI"            # or "AI Cybersecurity"
excerpt: "120 to 480 characters. Answer the core question in the first sentence."
tags: ["5 to 8", "specific", "tags"]
readTime: "N min read"
featured: false
---

(body: 1,000 to 1,800 words, at least 3 ## sections, at least 3 external primary sources linked inline, at least one
internal link such as (/ai-security) or (/blog/<slug>), no em or en dashes, no horizontal rules, no H1)

---------------------------------------------------------------------
The daily workflow the scheduled writer follows (rules apply to every post):

${sop}`;
}

function buildServer() {
  const server = new McpServer(
    { name: "pranav-saji-blog", version: "1.0.0" },
    {
      instructions:
        "Tools to write and publish blog posts on pranav-saji.com. Start with get_writing_guide, look at list_posts to avoid repeating a topic, validate drafts with check_post, then submit_post.",
    },
  );

  server.registerTool(
    "get_writing_guide",
    {
      title: "Writing guide",
      description: "The voice, format, sourcing rules and front matter template every post must follow. Call this first.",
      annotations: { readOnlyHint: true },
    },
    async () => text(guide()),
  );

  server.registerTool(
    "list_posts",
    {
      title: "List posts",
      description: "Published posts, newest first: slug, date, category, title and tags. Use it to avoid repeating a topic.",
      inputSchema: { limit: z.number().int().min(1).max(200).default(30).describe("How many posts to return") },
      annotations: { readOnlyHint: true },
    },
    async ({ limit }) => {
      const posts = getAllPosts().slice(0, limit);
      return text(
        posts.map((p) => `${p.date} | ${p.slug} | ${p.category} | ${p.title} | ${p.tags.join(", ")}`).join("\n") ||
          "No posts.",
      );
    },
  );

  server.registerTool(
    "get_post",
    {
      title: "Get a post",
      description: "The full markdown of a published post, to match its style or to link to it.",
      inputSchema: { slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).describe("Post slug, e.g. lethal-trifecta-ai-agents") },
      annotations: { readOnlyHint: true },
    },
    async ({ slug }) => {
      const file = path.join(process.cwd(), "content/blog", `${slug}.md`);
      if (!fs.existsSync(file)) return { ...text(`No post with slug "${slug}". Use list_posts.`), isError: true };
      return text(fs.readFileSync(file, "utf8"));
    },
  );

  server.registerTool(
    "check_post",
    {
      title: "Check a draft",
      description:
        "Run the site's quality gate on a complete markdown post (front matter + body). Returns ok, or every problem to fix. The publish workflow applies exactly these rules.",
      inputSchema: { markdown: z.string().max(MAX_POST_BYTES).describe("The complete post file") },
      annotations: { readOnlyHint: true },
    },
    async ({ markdown }) => {
      const titles = getAllPosts().map((p) => p.title);
      const problems = checkPost(markdown, { strict: true, otherTitles: titles });
      return text(problems.length ? `Fix these:\n- ${problems.join("\n- ")}` : "ok: the post passes every check");
    },
  );

  server.registerTool(
    "submit_post",
    {
      title: "Submit a post for publishing",
      description:
        "Publish a post that passes check_post. It is committed to a review branch, re-checked and built by the site's publish workflow, then goes live at https://pranav-saji.com/blog/<slug>. This publishes publicly.",
      inputSchema: {
        markdown: z.string().max(MAX_POST_BYTES).describe("The complete post file that passed check_post"),
        topics: z.array(z.string().max(80)).max(12).optional().describe("Topic keywords for the manifest (defaults to the tags)"),
      },
      annotations: { destructiveHint: false, idempotentHint: false, openWorldHint: true },
    },
    async ({ markdown, topics }) => {
      const posts = getAllPosts();
      const problems = checkPost(markdown, { strict: true, otherTitles: posts.map((p) => p.title) });
      if (problems.length) return { ...text(`Not submitted. Fix these first:\n- ${problems.join("\n- ")}`), isError: true };

      const { fm } = parsePost(markdown);
      const slug = String(fm.slug);
      const branch = `claude/daily-post-${slug}`;
      if (posts.some((p) => p.slug === slug) || (await readFile(`content/blog/${slug}.md`)))
        return { ...text(`A post with slug "${slug}" already exists. Choose another slug.`), isError: true };
      const pending = await branches(`claude/daily-post-${slug}`);
      if (pending.includes(branch)) return { ...text(`"${slug}" is already waiting to publish.`), isError: true };

      const manifestFile = await readFile("content/blog/_manifest.json");
      const manifest = manifestFile ? JSON.parse(manifestFile.text) : { posts: [] };
      manifest.posts.push({
        slug,
        title: String(fm.title),
        category: String(fm.category),
        date: String(fm.date),
        topics: (topics ?? (fm.tags as string[]) ?? []).map(String).slice(0, 12),
        source: "mcp",
      });

      await commitToNewBranch(
        branch,
        [
          { path: `content/blog/${slug}.md`, text: markdown.endsWith("\n") ? markdown : `${markdown}\n` },
          { path: "content/blog/_manifest.json", text: `${JSON.stringify(manifest, null, 2)}\n` },
        ],
        `blog: ${String(fm.title).slice(0, 100)}`,
      );
      const started = await runPublisher().catch(() => false);
      return text(
        `Submitted "${fm.title}".\nBranch: ${branch}\nWill be live at ${SITE}/blog/${slug} ${
          started ? "in about 5 minutes" : "within 30 minutes (next scheduled publish run)"
        }.\nCall post_status with slug "${slug}" to follow it.`,
      );
    },
  );

  server.registerTool(
    "post_status",
    {
      title: "Post status",
      description: "Whether a submitted post is live, still waiting to publish, or was rejected by the publish workflow.",
      inputSchema: { slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/) },
      annotations: { readOnlyHint: true, openWorldHint: true },
    },
    async ({ slug }) => {
      const url = `${SITE}/blog/${slug}`;
      const live = await fetch(url, { method: "HEAD", cache: "no-store" }).then((r) => r.ok).catch(() => false);
      if (live) return text(`Live: ${url}`);
      if ((await branches(`claude/daily-post-${slug}`)).includes(`claude/daily-post-${slug}`))
        return text("Waiting: the publish workflow has not run yet, or the site is still deploying.");
      if ((await branches(`claude/rejected-post-${slug}`)).includes(`claude/rejected-post-${slug}`))
        return text(
          "Rejected by the publish workflow (failed a check or the build). See https://github.com/pranavsaji/Pranav-Website/actions/workflows/publish-daily-post.yml",
        );
      if (await readFile(`content/blog/${slug}.md`)) return text("Published to main; the site is deploying. Check again in a minute.");
      return text(`No post or pending submission found for "${slug}".`);
    },
  );

  server.registerPrompt(
    "write_article",
    {
      title: "Write an article for pranav-saji.com",
      description: "Research, write, check and publish one article in Pranav's voice.",
      argsSchema: { topic: z.string().describe("What the article should cover, or 'today's biggest AI security story'") },
    },
    ({ topic }) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Write one article for pranav-saji.com about: ${topic}

1. Call get_writing_guide and follow it exactly.
2. Call list_posts so you do not repeat a recent topic; link a related post if one fits.
3. Research with your own web tools. Open every source you cite and cite at least 3 primary sources inline.
4. Draft the full markdown file, call check_post, fix every problem, repeat until it says ok.
5. Show me the title and a 3-line summary, and wait for my go-ahead before calling submit_post.`,
          },
        },
      ],
    }),
  );

  return server;
}

async function handle(req: Request) {
  if (!authorized(req)) {
    return new Response(JSON.stringify({ error: "unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json", "WWW-Authenticate": "Bearer" },
    });
  }
  const server = buildServer();
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  await server.connect(transport);
  return transport.handleRequest(req);
}

// Stateless server: POST only. A GET would open a server-to-client SSE stream that the SDK never closes, so each
// connected client held a function open until maxDuration and then reconnected, burning function time around the clock
// (this exhausted the Hobby plan's function-duration allowance and paused the site in Dec 2026). The MCP spec lets a
// server answer GET with 405 to say it offers no stream; clients then use POST alone. DELETE ends sessions, and there
// are none.
function methodNotAllowed() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}

export { handle as POST, methodNotAllowed as GET, methodNotAllowed as DELETE };
