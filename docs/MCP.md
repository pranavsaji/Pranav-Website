# pranav-saji.com MCP server

Any MCP client can read the writing guide and posts, check a draft against the site's quality gate, and publish an
article. Endpoint: `https://pranav-saji.com/api/mcp` (Streamable HTTP, stateless). Code: `src/app/api/mcp/route.ts`.

## Tools

| Tool | What it does |
|---|---|
| `get_writing_guide` | Voice, format, sourcing rules, front matter template, today's date. Call first. |
| `list_posts` | Published posts, newest first (slug, date, category, title, tags). |
| `get_post` | Full markdown of one post. |
| `check_post` | Runs the quality gate (`src/lib/post-rules.mjs`, the same rules the publisher enforces). |
| `submit_post` | Commits the post to `claude/daily-post-<slug>` and starts the publish workflow. Publishes publicly. |
| `post_status` | Live, waiting, or rejected. |

Prompt `write_article(topic)` walks a client through research, drafting, checking, and asks you before submitting.

## Server secrets (Vercel project settings, Production)

- `MCP_TOKEN`: accepted only as `Authorization: Bearer <token>`. Copy in `~/.config/pranav-saji-mcp/token`.
- `MCP_URL_TOKEN` (optional): a separate token for clients that only take a URL (`?key=`). A URL can end up in
  logs and browser history, so it is kept separate and can be rotated alone. Copy in `~/.config/pranav-saji-mcp/url-token`.
  Leave it unset to turn URL access off.
- With neither set, the endpoint refuses every request.
- `BLOG_GITHUB_TOKEN`: fine-grained GitHub token, repository `pranavsaji/Pranav-Website` only, permissions
  Contents: Read and write, Actions: Read and write. Needed only by `submit_post` and `post_status`.

Rotate either by replacing the value in Vercel and redeploying.

## Connecting a client


- **Claude Code:** `claude mcp add --transport http pranav-blog https://pranav-saji.com/api/mcp --header "Authorization: Bearer $(cat ~/.config/pranav-saji-mcp/token)"`
- **Claude Desktop / claude.ai (custom connector):** Settings → Connectors → Add custom connector, URL
  `https://pranav-saji.com/api/mcp?key=<MCP_URL_TOKEN>` (these only take a URL).
- **Any other MCP client or app:** Streamable HTTP to the endpoint with header `Authorization: Bearer <token>`.

## Safety

- Nothing here writes to `main`. `submit_post` pushes a branch; `.github/workflows/publish-daily-post.yml` runs from
  `main`, copies only the post and manifest entry, re-runs the checker and the build, then publishes.
- Front matter must be YAML (`---js` is refused everywhere; gray-matter would execute it).
- Posts carry `"source": "mcp"` in `content/blog/_manifest.json`; the daily writer does not count them as its post.
