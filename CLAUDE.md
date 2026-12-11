@AGENTS.md

# Pranav Website — Claude Context

## Purpose
Personal portfolio site for Pranav Saji (AI Leader, SF Bay Area) — deployed at pranav-saji.com.

## Stack
- Next.js 16 (App Router) + React 19 + TypeScript 5
- Tailwind CSS v4 (PostCSS plugin, `@import "tailwindcss"` in globals.css)
- No database, no auth, no API routes — fully static output

## File Map
| File | Purpose |
|------|---------|
| `src/lib/data.ts` | Single source of truth — all content (experiences, stats, skills, recognitions, publications, `projects`, `projectCategories`, `symosisProjects`, `certifications` — the last supports optional `note` (score/highlight) and `url` (credential link), both rendered on /about and /recognitions) |
| `src/lib/projectStyles.ts` | `ACCENT` (Tailwind class strings per accent color) + `DOMAIN_ICON` (SVG path per domain slug) — a new project domain needs entries in both |
| `src/app/projects/` | Projects hub (79 open-source + 24 Symosis = "100+"; newest builds lead the `projects` array; `repo` is optional for private-source products, which show only a Live link), per-domain SEO pages at `/projects/[domain]` (9 domains incl. `systems`), all derived from `projectCategories` |
| `src/app/globals.css` | Global styles, custom classes (`.card`, `.btn`, `.stat-card`, `.text-gradient`, `.tag`) |
| `src/app/layout.tsx` | Root layout — fonts, Nav, Footer |
| `src/app/page.tsx` | Home: hero, stats strip, featured experience, skills preview, FAQ, CTA |
| `src/app/ai/page.tsx` | SEO pillar page — "Pranav Saji AI Leader & Expert" hub targeting "pranav ai"; pillars, stats, post list, FAQ, Connect-with-Pranav block; ProfilePage + FAQPage schema. In nav as "AI" |
| `src/app/ai-security/page.tsx` | SEO pillar page — "Pranav Saji AI Security Expert" hub; auto-links all AI-security blog posts (cluster), ProfilePage + FAQPage schema. Linked from /ai (not in nav) |
| `src/components/Nav.tsx` | Top nav with "Get in touch" CTA ("Channels" replaced "Videos" in the nav; /videos is linked from /channels and the footer) |
| `src/app/channels/page.tsx` | Channels hub: Pranav Innovates (`channel` in data.ts: handles, series), latest 6 videos, `writingChannels`, FAQ; CreativeWorkSeries + FAQPage schema |
| `src/lib/videos.ts` | Shared fetch of the Pranav Innovates feed (pranavinnovates.com/videos.json) + VideoObject schema, used by /videos and /channels (revalidate 6h) |
| `src/lib/llms.ts` | Builds /llms.txt (identity, key pages, latest 12 projects, channel, posts); /llms-full.txt appends every post's full text |
| `src/app/robots.ts` | Allows all crawlers and names the AI search/answer bots explicitly; disallows /api/ |
| `src/app/*/page.tsx` | Sub-pages: about, experience, ai-security, skills, recognitions, research, writing, blog, contact |

## CLI / Entry Points
```bash
npm run dev      # local dev (localhost:3000)
npm run build    # production build
npm run lint     # ESLint
```

## Key Design Decisions
- All site content lives in `src/lib/data.ts` — edit there, not in page components
- Hero photo: portrait rectangle `360×450px`, `rounded-2xl`, `object-top` crop — not a circle
- Stats strip: 3 leader-tier metrics only (`$50M+`, `3M+`, `Fortune 500`) — keep executive-level, no percentages
- Color system: `#040d1e` navy background; blue-indigo gradient (`#3b82f6 → #6366f1 → #0ea5e9`) for `.text-gradient`; trust-building deep navy matches LinkedIn/IBM aesthetic
- No `node_modules` present in repo — run `npm install` before `npm run dev`
- Projects tab mirrors github.com/pranavsaji (82 repos): all substantive repos are in `data.ts`; test/fork/profile repos (claude-test, rufus, churntest, fluttertest*, Course, portfolio forks, tipcalculator, older portfolios, Java-Project) deliberately excluded
- Project counts ("100+") are hardcoded in `/projects` metadata + `llms.txt` — update both when adding projects; bump `/projects` date in `sitemap.ts`

## Daily blog automation
- Cloud scheduled task (claude.ai/code/routines) runs daily, follows `workflows/daily_blog_post.md`, pushes one post to a `claude/daily-post-YYYY-MM-DD` branch
- `.github/workflows/publish-on-push.yml` dispatches the publish workflow (on `main`) the moment a `claude/daily-post-*` branch is pushed
- `.github/workflows/publish-daily-post.yml` runs on that dispatch and every 30 min (backup) from `main` (never from the agent's branch): copies only the new post + manifest entry onto `main`, runs `tools/check_post.mjs` + build, commits, pings IndexNow; failures are renamed `claude/rejected-post-*`
- Front matter must be YAML: `---js` is disabled in `src/lib/blog.ts` and the checker (gray-matter would execute it)
- `node tools/check_post.mjs <post.md>` is the quality gate (sources, internal link, no em dashes, length, manifest); `--all` checks house style on every post
- To change what posts cover, edit `workflows/daily_blog_post.md`, not the schedule
- MCP server at `/api/mcp` (`src/app/api/mcp/route.ts`, docs in `docs/MCP.md`): tools to read the guide/posts, `check_post`, `submit_post` (pushes a `claude/daily-post-<slug>` branch via `src/lib/github.ts`). Needs Vercel env `MCP_TOKEN` + `BLOG_GITHUB_TOKEN`
- Quality rules live in `src/lib/post-rules.mjs`, shared by the CLI checker, the publisher and the MCP server; manifest entries carry `source: daily|mcp`

## Git / Deploy
- Remote: `git@github.com:pranavsaji/Pranav-Website.git` (branch: `main`)
- Deploy: Vercel team `talk-to-my-hand` (pranavs.mec account), project `pranav-website`, since 2026-12-11. Not Git-connected in Vercel: `.github/workflows/deploy.yml` deploys every push to `main`, and `publish-daily-post.yml` deploys after it publishes (both need repo secrets VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID). Manual: `vercel deploy --prod` from a checkout linked to that project.
- Domain: pranav-saji.com

## Press Outreach Structure

### media-article/
Contains drafted articles for trade publication submission. One file per article. Each file has a comment block at the top with submission metadata (outlet, email, word count, status). Do not deploy these as web pages — they are working documents only.

| File | Outlet | Status |
|---|---|---|
| `mcp-poisoning-your-agent-trusts-its-tools.md` | HackerNoon | Published 2026-06-03 — [link](https://hackernoon.com/your-ai-agent-trusts-its-tools-too-much) |
| `sspm-illusion-of-control-dark-reading.md` | Dark Reading | Ready to send |
| `deepfake-cfo-fraud-sc-media.md` | SC Media | Ready to send |
| `ai-agents-fail-integration-layer-venturebeat.md` | VentureBeat | Submitted, watch Google Doc |
| `ai-finds-zero-days-what-security-teams-must-do.md` | Dark Reading / SC Media | Ready to send |
| `ai-coding-agents-rce-trustfall-symjack-dark-reading.md` | Dark Reading / The Hacker News | Draft, news hook fresh (SymJack May 26, TrustFall June 2026) |
| `ai-cyber-weapon-executive-order-mexico-breach-venturebeat.md` | VentureBeat / SC Media | Draft, news hook fresh (EO signed June 2, 2026) |

### qwoted/
One file per Qwoted journalist opportunity. Named `NNN-short-description-reporter-name.md`. Each file contains: opportunity details, why it fits Pranav, the exact pitch sent, and an outcome tracker. Update outcome when the article publishes or the pitch is not selected.

Convention: never write a new pitch without creating a corresponding file here first.

## Last Updated
2026-12-03
