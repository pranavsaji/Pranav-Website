#!/usr/bin/env node
// Quality gate for blog posts. The daily routine, the MCP server and the publish Action all apply these rules
// (src/lib/post-rules.mjs).
//
// Usage:
//   node tools/check_post.mjs content/blog/<slug>.md   # check one post (strict: what a new post must meet)
//   node tools/check_post.mjs --all                    # check every post (house-style rules only)
//
// Exits 1 on any failure, printing one line per problem.

import fs from "node:fs";
import path from "node:path";
import { checkPost, parsePost } from "../src/lib/post-rules.mjs";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

const args = process.argv.slice(2);
const all = args.includes("--all");
const files = all
  ? fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md") && !f.startsWith("_")).map((f) => path.join(BLOG_DIR, f))
  : args.filter((a) => !a.startsWith("--"));

if (!files.length) {
  console.error("usage: node tools/check_post.mjs <post.md> | --all");
  process.exit(2);
}

const manifestSlugs = JSON.parse(fs.readFileSync(path.join(BLOG_DIR, "_manifest.json"), "utf8")).posts.map((p) => p.slug);

function otherTitles(except) {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_") && f !== except)
    .map((f) => {
      try {
        return String(parsePost(fs.readFileSync(path.join(BLOG_DIR, f), "utf8")).fm.title || "");
      } catch {
        return "";
      }
    });
}

let failed = 0;
for (const f of files) {
  const base = path.basename(f);
  const problems = checkPost(fs.readFileSync(f, "utf8"), {
    slug: base.replace(/\.md$/, ""),
    strict: !all,
    otherTitles: all ? [] : otherTitles(base),
    manifestSlugs: all ? null : manifestSlugs,
  });
  if (problems.length) {
    failed++;
    for (const p of problems) console.log(`FAIL ${path.relative(process.cwd(), f)}: ${p}`);
  } else console.log(`ok   ${path.relative(process.cwd(), f)}`);
}
process.exit(failed ? 1 : 0);
