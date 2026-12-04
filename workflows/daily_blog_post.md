# Workflow: daily blog post for pranav-saji.com

Run once a day by a scheduled Claude Code agent (cloud routine). It researches the last 24 to 72 hours of AI and AI-security
news, writes one original post in Pranav's voice, checks it, and pushes it to a `claude/daily-post-YYYY-MM-DD` branch.
The GitHub Action `.github/workflows/publish-daily-post.yml` (runs every 30 minutes from `main`) copies only the new post
and its manifest entry onto `main`, re-runs the checker and the build, commits, and pings IndexNow; Vercel deploys
`main`. A branch that touches anything outside `content/blog/` or fails a check is renamed `claude/rejected-post-*`.

Edit this file to change what the daily post covers; the schedule itself only says "follow workflows/daily_blog_post.md".

## Objective

One post a day that a CISO, an AI engineering lead or a founder would actually forward: a timely news hook, a clear
opinion, and practical guidance, with every factual claim linked to a primary source. Publishing nothing is better than
publishing a thin or wrong post. Google treats mass-produced, unoriginal AI pages as spam, so quality is the whole job.

## Steps

1. **Sync.** `git pull --ff-only origin main`, then `npm ci` (or `npm install` if there is no lockfile change).
2. **See what exists.** Read `content/blog/_manifest.json` and the titles and tags of the last 15 posts in
   `content/blog/`. Do not repeat a topic covered in the last 30 days unless there is a genuinely new development.
3. **Pick the category.** Alternate with the most recent post: if it was `AI Cybersecurity`, write `AI`, and the other
   way round. Break the rule only when one category has a clearly bigger story today.
4. **Find the story.** Use web search for news from the last 72 hours. Good sources: vendor security advisories and
   blogs (OpenAI, Anthropic, Google, Microsoft, AWS, Meta), CISA and NIST, CVE entries, arXiv, The Hacker News,
   BleepingComputer, The Register, TechCrunch, The Verge, Wiz, Unit 42, Trail of Bits. Pick the one story with the most
   consequence for people building or securing AI. Open and read the primary sources; never cite a page you did not
   open. If nothing in 72 hours is worth a post, write an evergreen practical guide on a topic from the lists in
   `tools/blog_builder.py` that is not yet covered, still with real sources.
5. **Angle.** Pranav is Head of AI Security at Symosis Security and an ML consultant. The post should say what happened
   (briefly), why it matters, what most coverage gets wrong or misses, and what a team should do this week. Where
   relevant, connect to his own work: `/projects` (Threatline, Exorcist 98, Quartermaster AI and TrustRail, MCP
   security), `/ai-security`, or an earlier post. Never invent personal anecdotes, client stories, numbers or quotes.
6. **Write** `content/blog/<slug>.md` with this frontmatter (all strings quoted):

   ```yaml
   ---
   title: "Specific, searchable title, under 110 characters"
   slug: "lowercase-hyphen-slug-matching-the-file-name"
   date: "YYYY-MM-DD"            # today, Pacific time
   category: "AI" | "AI Cybersecurity"
   excerpt: "120 to 480 characters. Answers the core question in the first sentence."
   tags: ["5 to 8", "specific", "tags"]
   readTime: "N min read"        # words / 230, rounded up
   featured: false
   ---
   ```

   Body rules:
   - 1,000 to 1,800 words. Open with the news and the stakes in the first two sentences (this is what AI answer
     engines quote). No "In today's fast-paced world" openings.
   - At least 3 `##` sections with headings phrased the way people search ("How the attack works", "What to do this
     week"). Use `###` under them where helpful. No H1 in the body, no horizontal rules.
   - Link every factual claim inline to its primary source (at least 3 different external domains) and link at least
     one related page on this site with a relative link such as `/ai-security` or `/blog/<slug>`.
   - End with a short "What to do this week" list of concrete actions. No "Conclusion" heading.
   - **No em dashes or en dashes anywhere** (house style). Use commas, colons, parentheses or full stops.
   - Plain, direct, first person where natural. Avoid stock AI phrasing (delve, tapestry, game-changer, landscape).
   - If a fact is uncertain or reported by only one outlet, say so.
7. **Manifest.** Append `{ "slug", "title", "category", "date", "topics": [...], "source": "daily" }` to
   `content/blog/_manifest.json`. (Posts submitted through the site's MCP server carry `"source": "mcp"`.)
8. **Check.** `node tools/check_post.mjs content/blog/<slug>.md` must print `ok`. Fix and re-run until it does. Then
   `npm run build` must succeed. If either cannot be made to pass, stop without committing and report why.
9. **Self-review.** Re-read the post once as a skeptical editor: is every number and date in the sources you opened?
   Does it say something the source articles did not? Cut anything that is padding.
10. **Publish.** Commit only the new post and the manifest, on a new branch, and push that branch (never `main`):
    `git checkout -b claude/daily-post-$(TZ=America/Los_Angeles date +%F)`
    `git add content/blog/<slug>.md content/blog/_manifest.json`
    `git commit -m "blog: <title>"` and `git push -u origin HEAD`.
11. **Confirm.** The Action publishes within about 30 minutes. If `gh` is available, `gh run list --workflow "Publish daily post" --limit 1`
    shows the result; otherwise check that `https://pranav-saji.com/blog/<slug>` returns 200 after about 5 minutes.
12. **Report** the title, URL, sources used and checker output.

## Edge cases

- **The Action rejects the post**: the branch is renamed `claude/rejected-post-<date>` and the run log says why. That
  day is skipped; the next run starts fresh.
- **Today's daily post already exists** (a manifest entry dated today with `"source": "daily"` on `main`, or a
  `claude/daily-post-<today>` branch on origin): stop, do nothing. Posts with `"source": "mcp"` do not count; they were
  written by Pranav through another app, so write today's post anyway, on a different topic.
- **Breaking story involving a named person or company and an accusation**: stick to what the primary sources say,
  attribute it, and avoid speculation about intent or guilt.
- **Never** edit other posts, site code or config from this workflow. Never commit secrets or `.env` files.
