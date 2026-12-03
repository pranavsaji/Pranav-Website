#!/usr/bin/env node
// Quality gate for blog posts. The daily blog routine must pass this before it commits.
//
// Usage:
//   node tools/check_post.mjs content/blog/<slug>.md   # check one post (strict: what a new post must meet)
//   node tools/check_post.mjs --all                    # check every post (house-style rules only)
//
// Exits 1 on any failure, printing one line per problem.

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content/blog");
const CATEGORIES = ["AI", "AI Cybersecurity"];
// gray-matter evaluates "---js" front matter as code; posts come from an automated agent, so only YAML is allowed.
const noJs = () => {
  throw new Error("JavaScript front matter is not allowed");
};
const MATTER_OPTIONS = { engines: { js: noJs, javascript: noJs } };

const REQUIRED = ["title", "slug", "date", "category", "excerpt", "tags", "readTime"];

function words(md) {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

function check(file, { strict }) {
  const problems = [];
  const raw = fs.readFileSync(file, "utf8");
  if (raw.split("\n", 1)[0].trim() !== "---") return ["first line must be exactly --- (YAML front matter only)"];
  let fm, body;
  try {
    ({ data: fm, content: body } = matter(raw, MATTER_OPTIONS));
  } catch (e) {
    return [`frontmatter does not parse: ${e.message}`];
  }

  for (const k of REQUIRED) if (fm[k] === undefined || fm[k] === "") problems.push(`missing frontmatter "${k}"`);
  const slug = path.basename(file, ".md");
  if (fm.slug && fm.slug !== slug) problems.push(`slug "${fm.slug}" does not match file name "${slug}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) problems.push(`file name "${slug}" is not a lowercase-hyphen slug`);
  if (fm.date && !/^\d{4}-\d{2}-\d{2}$/.test(String(fm.date))) problems.push(`date "${fm.date}" is not YYYY-MM-DD (quote it)`);
  if (fm.category && !CATEGORIES.includes(fm.category)) problems.push(`category must be one of ${CATEGORIES.join(" | ")}`);
  if (fm.tags && (!Array.isArray(fm.tags) || fm.tags.length < 3)) problems.push("tags must be a list of at least 3");
  if (fm.readTime && !/^\d+ min read$/.test(fm.readTime)) problems.push(`readTime "${fm.readTime}" must look like "8 min read"`);

  // House style: the site removed every em and en dash (commit "remove all em and en dashes").
  const dashLines = raw.split("\n").map((l, i) => (/[–—]/.test(l) ? i + 1 : 0)).filter(Boolean);
  if (dashLines.length) problems.push(`em/en dash on line(s) ${dashLines.slice(0, 8).join(", ")}; rewrite with commas, colons or periods`);
  if (/^\s*(---|\*\*\*|___)\s*$/m.test(body)) problems.push("horizontal rule in body (house style: none)");
  if (/^#\s/m.test(body)) problems.push("H1 in body: the title is the H1, use ## and ###");

  if (strict) {
    const n = words(body);
    if (n < 900) problems.push(`body is ${n} words; a daily post needs at least 900`);
    if (n > 2600) problems.push(`body is ${n} words; keep it under 2600`);
    const h2 = (body.match(/^##\s/gm) || []).length;
    if (h2 < 3) problems.push(`only ${h2} H2 sections; use at least 3 so the post is scannable`);
    const links = [...body.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]);
    const external = new Set(links.filter((u) => !u.includes("pranav-saji.com")).map((u) => new URL(u).hostname));
    if (external.size < 3) problems.push(`cites ${external.size} external source domain(s); cite at least 3 primary sources inline`);
    const internal = links.some((u) => u.includes("pranav-saji.com")) || /\]\(\/[a-z]/.test(body);
    if (!internal) problems.push("no internal link; link at least one related pranav-saji.com page or post");
    const t = String(fm.title || "");
    if (t.length > 110) problems.push(`title is ${t.length} characters; keep it under 110`);
    const ex = String(fm.excerpt || "");
    if (ex.length < 120 || ex.length > 480) problems.push(`excerpt is ${ex.length} characters; aim for 120 to 480`);
    if (/\b(delve|tapestry|in today's fast-paced|game-changer|ever-evolving landscape|unlock the power)\b/i.test(body))
      problems.push("stock AI phrasing found (delve / tapestry / game-changer / ...); rewrite in Pranav's plain voice");

    const today = new Date().toISOString().slice(0, 10);
    if (fm.date && String(fm.date) > today) problems.push(`date ${fm.date} is in the future`);

    const others = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md") && f !== path.basename(file));
    const title = t.toLowerCase();
    for (const f of others) {
      const o = matter(fs.readFileSync(path.join(BLOG_DIR, f), "utf8"), MATTER_OPTIONS).data;
      if (String(o.title || "").toLowerCase() === title) problems.push(`same title as ${f}`);
    }
    const manifest = JSON.parse(fs.readFileSync(path.join(BLOG_DIR, "_manifest.json"), "utf8"));
    if (!manifest.posts.some((p) => p.slug === slug)) problems.push("not listed in content/blog/_manifest.json");
  }
  return problems;
}

const args = process.argv.slice(2);
const all = args.includes("--all");
const files = all
  ? fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md") && !f.startsWith("_")).map((f) => path.join(BLOG_DIR, f))
  : args.filter((a) => !a.startsWith("--"));

if (!files.length) {
  console.error("usage: node tools/check_post.mjs <post.md> | --all");
  process.exit(2);
}

let failed = 0;
for (const f of files) {
  const problems = check(f, { strict: !all });
  if (problems.length) {
    failed++;
    for (const p of problems) console.log(`FAIL ${path.relative(process.cwd(), f)}: ${p}`);
  } else console.log(`ok   ${path.relative(process.cwd(), f)}`);
}
process.exit(failed ? 1 : 0);
