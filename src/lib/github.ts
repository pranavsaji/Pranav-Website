// Minimal GitHub REST client for the MCP server: read files from main and put a new post on a
// claude/daily-post-* branch. Uses BLOG_GITHUB_TOKEN, a fine-grained token limited to pranavsaji/Pranav-Website with
// Contents: read & write and Actions: read & write. The publish Action, not this code, decides what reaches main.

const REPO = "pranavsaji/Pranav-Website";
const API = `https://api.github.com/repos/${REPO}`;

function token() {
  const t = process.env.BLOG_GITHUB_TOKEN;
  if (!t) throw new Error("BLOG_GITHUB_TOKEN is not set on the server");
  return t;
}

async function gh(path: string, init: RequestInit = {}) {
  const r = await fetch(`${API}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token()}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "pranav-saji-mcp",
      ...(init.headers || {}),
    },
  });
  return r;
}

async function ghJson<T>(path: string, init: RequestInit = {}): Promise<T> {
  const r = await gh(path, init);
  if (!r.ok) throw new Error(`GitHub ${init.method ?? "GET"} ${path} failed: ${r.status} ${(await r.text()).slice(0, 200)}`);
  return r.json() as Promise<T>;
}

/** A file's text on a ref, or null if it does not exist. */
export async function readFile(path: string, ref = "main"): Promise<{ text: string; sha: string } | null> {
  const r = await gh(`/contents/${path}?ref=${encodeURIComponent(ref)}`);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`GitHub read ${path} failed: ${r.status}`);
  const j = (await r.json()) as { content: string; sha: string };
  return { text: Buffer.from(j.content, "base64").toString("utf8"), sha: j.sha };
}

/** Names of files in a directory on main. */
export async function listDir(path: string): Promise<string[]> {
  const j = await ghJson<{ name: string; type: string }[]>(`/contents/${path}?ref=main`);
  return j.filter((e) => e.type === "file").map((e) => e.name);
}

/** Branch names starting with a prefix. */
export async function branches(prefix: string): Promise<string[]> {
  const r = await gh(`/git/matching-refs/heads/${prefix}`);
  if (!r.ok) return [];
  const j = (await r.json()) as { ref: string }[];
  return j.map((x) => x.ref.replace("refs/heads/", ""));
}

/** Create a branch from main and commit files to it. Fails if the branch exists. */
export async function commitToNewBranch(branch: string, files: { path: string; text: string }[], message: string) {
  const main = await ghJson<{ object: { sha: string } }>(`/git/ref/heads/main`);
  await ghJson(`/git/refs`, {
    method: "POST",
    body: JSON.stringify({ ref: `refs/heads/${branch}`, sha: main.object.sha }),
  });
  for (const f of files) {
    const existing = await readFile(f.path, branch);
    await ghJson(`/contents/${f.path}`, {
      method: "PUT",
      body: JSON.stringify({
        message,
        branch,
        content: Buffer.from(f.text, "utf8").toString("base64"),
        ...(existing ? { sha: existing.sha } : {}),
      }),
    });
  }
}

/** Start the publish workflow now instead of waiting for its 30-minute schedule. Best effort. */
export async function runPublisher(): Promise<boolean> {
  const r = await gh(`/actions/workflows/publish-daily-post.yml/dispatches`, {
    method: "POST",
    body: JSON.stringify({ ref: "main" }),
  });
  return r.status === 204;
}
