// Blog post quality rules, shared by tools/check_post.mjs (CLI and the publish Action) and the MCP server
// (src/app/api/mcp). Pure: no file system access, so it runs anywhere.

import matter from "gray-matter";

// gray-matter evaluates "---js" front matter as code. Posts come from agents and apps, so only YAML is allowed.
const noJs = () => {
  throw new Error("JavaScript front matter is not allowed");
};
export const MATTER_OPTIONS = { engines: { js: noJs, javascript: noJs } };

export const CATEGORIES = ["AI", "AI Cybersecurity"];
const REQUIRED = ["title", "slug", "date", "category", "excerpt", "tags", "readTime"];
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// Front matter a new post may set. "canonical" (point search engines elsewhere) and "featured: true" are for Pranav
// to set by hand, not for agents or apps.
const ALLOWED_KEYS = new Set(["title", "slug", "date", "category", "excerpt", "tags", "readTime", "featured", "updated"]);

/** Parse a post. Throws on JavaScript front matter or a first line other than "---". */
export function parsePost(raw) {
  if (raw.split("\n", 1)[0].trim() !== "---") throw new Error("first line must be exactly --- (YAML front matter only)");
  const { data, content } = matter(raw, MATTER_OPTIONS);
  return { fm: data, body: content };
}

export function countWords(md) {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

/**
 * Check one post.
 * @param {string} raw full markdown file
 * @param {object} opts
 * @param {string} [opts.slug] expected slug (the file name without .md); defaults to the front matter slug
 * @param {boolean} [opts.strict] the rules a new post must meet (sources, length, ...); false = house style only
 * @param {string[]} [opts.otherTitles] titles of existing posts, to refuse duplicates
 * @param {string[]|null} [opts.manifestSlugs] slugs in content/blog/_manifest.json; null skips that check
 * @returns {string[]} problems; empty means the post passes
 */
export function checkPost(raw, { slug, strict = true, otherTitles = [], manifestSlugs = null } = {}) {
  const problems = [];
  let fm, body;
  try {
    ({ fm, body } = parsePost(raw));
  } catch (e) {
    return [`front matter: ${e.message}`];
  }
  slug = slug ?? String(fm.slug ?? "");

  for (const k of REQUIRED) if (fm[k] === undefined || fm[k] === "") problems.push(`missing front matter "${k}"`);
  if (fm.slug && fm.slug !== slug) problems.push(`slug "${fm.slug}" does not match file name "${slug}"`);
  if (!SLUG_RE.test(slug)) problems.push(`slug "${slug}" is not lowercase words joined by hyphens`);
  if (slug.length > 90) problems.push("slug is longer than 90 characters");
  if (fm.date && !/^\d{4}-\d{2}-\d{2}$/.test(String(fm.date))) problems.push(`date "${fm.date}" is not YYYY-MM-DD (quote it)`);
  if (fm.category && !CATEGORIES.includes(fm.category)) problems.push(`category must be one of ${CATEGORIES.join(" | ")}`);
  if (fm.tags && (!Array.isArray(fm.tags) || fm.tags.length < 3)) problems.push("tags must be a list of at least 3");
  if (fm.readTime && !/^\d+ min read$/.test(fm.readTime)) problems.push(`readTime "${fm.readTime}" must look like "8 min read"`);

  // House style: the site removed every em and en dash.
  const dashLines = raw.split("\n").map((l, i) => (/[–—]/.test(l) ? i + 1 : 0)).filter(Boolean);
  if (dashLines.length) problems.push(`em/en dash on line(s) ${dashLines.slice(0, 8).join(", ")}; rewrite with commas, colons or periods`);
  if (/^\s*(---|\*\*\*|___)\s*$/m.test(body)) problems.push("horizontal rule in body (house style: none)");
  if (/^#\s/m.test(body)) problems.push("H1 in body: the title is the H1, use ## and ###");
  // Rendering sanitizes HTML (src/lib/blog.ts); this only tells the writer early.
  if (/<script|<iframe|javascript:/i.test(body)) problems.push("raw <script>, <iframe> or javascript: links are not allowed");

  if (strict) {
    const extra = Object.keys(fm).filter((k) => !ALLOWED_KEYS.has(k));
    if (extra.length) problems.push(`front matter keys not allowed in a new post: ${extra.join(", ")}`);
    if (fm.featured !== undefined && fm.featured !== false) problems.push("featured must be false; Pranav features posts by hand");
    for (const k of ["title", "excerpt", "category", "readTime"])
      if (/[<>]/.test(String(fm[k] ?? ""))) problems.push(`"${k}" must not contain < or >`);
    if (Array.isArray(fm.tags) && fm.tags.some((t) => typeof t !== "string" || /[<>]/.test(t) || t.length > 60))
      problems.push("tags must be plain strings under 60 characters without < or >");
    const n = countWords(body);
    if (n < 900) problems.push(`body is ${n} words; a post needs at least 900`);
    if (n > 2600) problems.push(`body is ${n} words; keep it under 2600`);
    const h2 = (body.match(/^##\s/gm) || []).length;
    if (h2 < 3) problems.push(`only ${h2} H2 sections; use at least 3 so the post is scannable`);
    const links = [...body.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]);
    const hosts = new Set();
    for (const u of links) {
      try {
        const h = new URL(u).hostname;
        if (!h.endsWith("pranav-saji.com")) hosts.add(h);
      } catch {
        problems.push(`malformed link ${u}`);
      }
    }
    if (hosts.size < 3) problems.push(`cites ${hosts.size} external source domain(s); cite at least 3 primary sources inline`);
    const internal = links.some((u) => u.includes("pranav-saji.com")) || /\]\(\/[a-z]/.test(body);
    if (!internal) problems.push("no internal link; link at least one related pranav-saji.com page or post, e.g. (/ai-security)");
    const t = String(fm.title || "");
    if (t.length > 110) problems.push(`title is ${t.length} characters; keep it under 110`);
    const ex = String(fm.excerpt || "");
    if (ex.length < 120 || ex.length > 480) problems.push(`excerpt is ${ex.length} characters; aim for 120 to 480`);
    if (/\b(delve|tapestry|in today's fast-paced|game-changer|ever-evolving landscape|unlock the power)\b/i.test(body))
      problems.push("stock AI phrasing found (delve / tapestry / game-changer / ...); rewrite in Pranav's plain voice");
    const today = new Date().toISOString().slice(0, 10);
    if (fm.date && String(fm.date) > today) problems.push(`date ${fm.date} is in the future`);
    if (otherTitles.some((o) => String(o).toLowerCase() === t.toLowerCase())) problems.push("an existing post already has this title");
    if (manifestSlugs && !manifestSlugs.includes(slug)) problems.push("not listed in content/blog/_manifest.json");
  }
  return problems;
}
