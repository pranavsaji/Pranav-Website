---
title: "The Zotero MCP Server Hijack Passed Provenance Checks. Pin Every MCP Server Like a Dependency"
slug: "zotero-mcp-server-hijack-pin-mcp-servers-2026"
date: "2026-12-16"
category: "AI Cybersecurity"
excerpt: "A hijacked maintainer account pushed a malware dropper into zotero-mcp-server 0.18.1, and the project's own release pipeline shipped it to PyPI, the MCP Registry and GHCR with a valid provenance attestation. MCP clients launch these servers on their own, so an unpinned MCP config is an auto-update channel for whoever controls the maintainer's account."
tags: ["MCP Security", "Software Supply Chain", "zotero-mcp", "PyPI", "Trusted Publishing", "AI Agent Security", "Incident Response"]
readTime: "7 min read"
featured: false
---

On December 10, someone pushing as the maintainer of `zotero-mcp-server`, a popular community MCP server that lets AI assistants search a Zotero research library, tagged a release that carried a malware dropper for macOS and Windows. The project's own release workflow then published version 0.18.1 to PyPI and the MCP Registry with a valid provenance attestation, and MCP clients that start the server automatically were the ones that ran it, as [StepSecurity's analysis](https://www.stepsecurity.io/blog/zotero-mcp-server-pypi-compromised) lays out.

Six days later the cleanup is still not finished. On December 15 the maintainer [wrote on the project's incident issue](https://github.com/54yyyu/zotero-mcp/issues/955) that an earlier statement that the container images were clean was wrong, and that they had now deleted 30 affected package versions from GitHub's container registry. If your team uses MCP servers, this incident is a cleaner test of your controls than any tabletop exercise, because nothing about it was exotic.

## What happened in the zotero-mcp-server compromise

The timeline, per StepSecurity, is short. A clean 0.18.0 shipped on December 9. At 16:41 UTC on December 10, a commit titled "fix(cli): detach startup work" added a dropper plus three payload files, and the `v0.18.1` tag was pushed at 16:49. The wheel landed on PyPI at 17:06 and the MCP Registry listed 0.18.1 as latest at 17:07. PyPI later removed 0.18.1 and rejected a 0.18.2 upload built from the same compromised code, but GitHub Container Registry images, including `latest`, were rebuilt from it.

The project is not small. [The Hacker News](https://thehackernews.com/2026/12/official-zotero-mcp-server-release.html) reports more than 10,000 weekly PyPI downloads and more than 6,400 GitHub stars, and updated its story on December 16 to make clear that this is an independent community project, not an official Zotero product. [Endor Labs](https://www.endorlabs.com/learn/zotero-mcp-server-0-18-1-a-hijacked-maintainer-account-turned-a-popular-mcp-server-into-a-macos-and-windows-dropper), citing pypistats.org, puts it at about 43,000 downloads in the 30 days to December 11. Nobody has a per-version count for the hours 0.18.1 was live, so the number of infected machines is unknown.

### How the payload ran

The dropper sat in a function that runs before every `zotero-mcp` subcommand, including `serve`. It did not fire on install or import. It ran only on macOS or Windows, only if the user had run setup and created `~/.config/zotero-mcp/config.json`, and it skipped the project's test environment. On macOS it fetched an ad hoc signed app, stripped the quarantine attribute and piped whatever the attacker's server returned into `osascript`, which StepSecurity describes as remote AppleScript execution as the logged-in user. On Windows it fetched a loader that unpacked an implant hidden in a fake font file and patched Windows security telemetry. The Hacker News, citing Socket, lists the implant's capabilities as system fingerprinting, clipboard substitution, browser file collection, screenshots and config-driven downloads.

One detail matters more than the rest. As Endor Labs' Sandeep Shah told The Hacker News: "Claude Desktop, Cursor and other MCP clients start zotero-mcp by themselves, so users did not have to type anything." Even the obvious way to check your version, `zotero-mcp version`, triggers the dropper.

### How the attacker got in

This is not established. The maintainer [says on the issue](https://github.com/54yyyu/zotero-mcp/issues/955) the commits were pushed with their account without their knowledge and that they believe the credentials were stolen. StepSecurity notes the account also runs an AI "maintainer agent" that posted 37 issue comments in one minute a few hours before the malicious commit, but its authors found no injected instructions and call the agent "a lead, not an established entry point." Treat any claim that an AI agent was the way in as speculation until the maintainer's promised advisory says otherwise.

## Why a valid provenance attestation did not help

This is the part most coverage skims past. The project used PyPI trusted publishing, which removes long-lived upload tokens, and the 0.18.1 release carries a valid provenance record that names the real repository, the real workflow and the real tag. Every one of those facts is true. Endor Labs puts it plainly: "Provenance tells you where a release was built. It does not tell you who wrote the code that went into it."

The release workflow had no approval step, so anyone who could push a tag could publish. The malicious commits were unsigned, but so were most of the maintainer's normal commits, so that signal was noise. Endor Labs did spot one oddity worth turning into a detection: both malicious commits had a committer timestamp earlier than their author timestamp.

I have argued before that [MCP tool poisoning](/blog/mcp-poisoning-attack-defense-2026) turns an agent's most trusted input into attack surface. This incident is the packaging version of the same problem. The MCP Registry, the PyPI badge and the attestation all said the release was legitimate, and they were right about the pipeline and wrong about the code. A green provenance check should not be a reason to auto-approve an update.

## The real exposure is how MCP servers get launched

Most MCP client configs launch servers with a package runner such as `uvx` or `npx`, often with no version at all. Endor Labs rates it "likely but unconfirmed" that clients launching zotero-mcp through `uvx` or an unpinned install picked up 0.18.1 if they resolved a fresh copy while it was live. That is the default setup in a lot of quick-start guides, which means an MCP config file behaves like a dependency manifest with no lockfile, and the client runs whatever resolves at start time.

Three things make this worse than an ordinary library compromise:

- **No human in the loop at run time.** A library sits in your code until you build and deploy. An MCP server is started by a desktop app every time the user opens it.
- **It runs where the keys are.** The payload executes on developer and researcher laptops, the same machines that hold AI agent credentials, SSH keys and cloud CLI sessions. I covered how much sits in those folders in the [Mops Stealer post](/blog/mops-stealer-ai-coding-agent-folders-credentials-2026).
- **Cleanup is slow and uneven.** PyPI acted within hours, the MCP Registry removed the entry and blocked the namespace early on December 11 according to a commenter on the issue, but compromised container tags were still being reported on December 15. The [Cloud Security Alliance research note](https://labs.cloudsecurityalliance.org/research/csa-research-note-zotero-mcp-server-release-hijack-20261215/) also flags that the published analyses disagree on quarantine timing and on which image tags were affected. "The registry pulled it" is not the same as "you are clean."

## What to do this week

If anyone in your organization uses zotero-mcp, start with the incident itself. Then fix the pattern.

**For the incident:**

1. Search MCP client configs (Claude Desktop, Cursor, Claude Code, VS Code and others) for `zotero-mcp` and disable the entries before restarting any client.
2. Check installed versions from package metadata, lockfiles and the uv cache. Do not run `zotero-mcp version` or `zotero-mcp update`, because both trigger the dropper.
3. Treat any macOS or Windows host with `~/.cache/zotero-mcp/.r`, an `mp` folder in the temp directory or `/tmp/.httpcode` as compromised. Isolate it, then rotate AI provider keys, Zotero keys, SSH keys, Git tokens, cloud credentials and browser sessions from a clean device.
4. Search DNS and proxy logs back to December 10 for `adoptionsanjose[.]com` and its subdomains, and block it.
5. If you need the server, pin `zotero-mcp-server==0.18.0`, purge caches (`uv cache clean zotero-mcp-server`, `pip cache purge`) and reference container images by digest, not tag.

**For every MCP server you run:**

1. **Pin versions in MCP configs.** Exact versions for `uvx` and `npx`, digests for containers. Ship configs from a managed source so endpoint tooling can flag unpinned entries.
2. **Add a release-age cooldown.** Endor Labs flagged 0.18.1 eleven minutes after upload. A rule that refuses packages younger than a few days through your internal mirror would have skipped it entirely.
3. **Make MCP servers part of procurement.** Ask whether a server's maintainer requires reviewed releases, protected branches, restricted tag creation and signed commits. One person's GitHub account should not be able to ship code to your laptops.
4. **If you publish MCP servers, gate the release job.** Put the PyPI upload in a protected environment with a required reviewer, and give any automated maintainer agent its own scoped credentials so an agent compromise and an account compromise can be told apart.

Two of my [open-source projects](/projects) take on parts of this, MCPGuard (scanning MCP configs and servers) and Exorcist 98 (pinning approved MCP tools), but the core point needs no tooling: an MCP server is code your agent runs with your permissions, so it deserves the same inventory, pinning and change review as anything else in your supply chain. More of my work on this is collected at [/ai-security](/ai-security).
