---
title: "Skill Rotsquatting: 2,692 Package Names Your AI Agents Will Install Are Free for Anyone to Claim"
slug: "skill-rotsquatting-agent-skills-dangling-references-2026"
date: "2026-12-21"
category: "AI Cybersecurity"
excerpt: "Bloom Security found 2,692 package names, repos and domains referenced by 5,183 public AI agent skills that anyone can register today, and its harmless placeholders drew over 200,000 installs in 48 hours. A skill is a dependency manifest written in English with no lockfile, so treat every skill your agents load like code you are about to run."
tags: ["Agent Skills", "Software Supply Chain", "Skill Rotsquatting", "Dependency Confusion", "AI Agent Security", "npm", "PyPI"]
readTime: "7 min read"
featured: false
---

AI agent skills, the folders of instructions and scripts that teach Claude Code, Codex and similar agents how to do a task, are quietly pointing thousands of agents at package names that nobody owns. On December 15, [Bloom Security published research](https://bloom.security/blog/skill-rotsquatting) showing that 2,692 names referenced by 5,183 public skills can be registered by anyone today, and that the inert placeholders it registered for some of them were installed more than 200,000 times within 48 hours.

[The Hacker News reported](https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html) on December 17 that agents at multiple enterprises, including Fortune 500 companies, were among those downloading the placeholders. Bloom calls the technique skill rotsquatting. The name is new. The underlying failure is old: we have taught agents to install software from instructions that nobody pins, nobody re-tests and nobody owns once the author moves on.

## What skill rotsquatting is

A skill is mostly prose. [Anthropic's Agent Skills documentation](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) describes it as a directory with a `SKILL.md` file of instructions plus optional scripts and reference files, which the agent reads and runs through bash when a request matches the skill's description. When a skill says "install the helper with `npx some-tool`" or "clone github.com/some-user/some-repo", the agent does exactly that, with whatever permissions it has on the machine it is running on.

Rot sets in when the thing the skill names stops existing. Bloom sorts dead references into four causes:

- **Vanished:** the package, repo or domain was deleted, renamed, transferred or unpublished.
- **Misplaced:** the package lives in a private registry the endpoint is not configured to use, so the install falls back to the public registry. This is classic dependency confusion, now triggered by an agent instead of a build script.
- **AI slop:** the name was never real, often because a model suggested it when the skill was written. Bloom counts 549 skills referencing `@anthropic/...` npm packages, a scope it says is not linked to Anthropic, which publishes under `@anthropic-ai`.
- **Local:** the command was meant to build from the repo's own source but resolves to a public registry instead.

In every case, the first person to register the dead name decides what thousands of agents install next.

### How big the exposure is

Bloom says it scanned five skill marketplaces (LobeHub, skills.sh, agentskill.sh, claudemarketplaces.com and SkillsMP) plus 1,093,159 skills found in 65,279 public GitHub repositories. The headline numbers from its write-up:

- 10,185 skills with at least one rotted reference, pointing at 5,377 distinct names.
- 2,692 of those names, referenced by 5,183 skills, are registerable by anyone right now. Another 2,707 names become registerable if their current owner deletes or renames them.
- 337 skills point at a single deleted GitHub account.
- Registerable names show up in 56 GitHub repositories with more than 1,000 stars and 11 with more than 10,000.

The registerable names span ecosystems: 960 PyPI projects (including `uvx` launched MCP servers), 696 npm packages or scopes (including `npx` launched MCP servers and CDN scripts), 440 GitHub accounts or repos and 442 unregistered domains, plus smaller counts on Docker Hub, Homebrew, crates.io, RubyGems, Go modules and VS Code extension publishers.

These are Bloom's own figures, and the 200,000 install count and the Fortune 500 detail come from Bloom's telemetry as relayed by The Hacker News. I have not seen independent replication yet. But the mechanism does not depend on the exact count, and anyone can check their own skills against it this afternoon.

## Why lockfiles do not save you here

The Hacker News piece makes the key point in one line: npm and PyPI have lockfiles, integrity hashes and namespace protections, and skill registries lack them. Your `package-lock.json` protects the packages your application declares. It does nothing for a package an agent decides to install at runtime because a markdown file told it to.

That gap is why I think most coverage of this story will undersell it. People will file it next to typosquatting and slopsquatting, the attacks where someone registers a misspelled or model-hallucinated package name and waits. Those depend on a developer or a model making a fresh mistake. Rotsquatting does not. The mistake is already written down, published, starred and copied into other collections. The skill is a standing order, and the attacker only has to fill it.

It also bypasses the review most teams think they are doing. A security reviewer who reads a skill today sees `npx some-mcp-server` and a package that, today, may not exist or may be a harmless placeholder. Nothing in the skill changes when the name is later registered by someone hostile. Anthropic's own documentation says as much: "Even trustworthy Skills can be compromised if their external dependencies change over time." Auditing the text once is not the control. Controlling what the text can cause is.

### Where this meets the agent's permissions

The blast radius is whatever the agent can touch. In [Anthropic's Claude Code setup](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview), skills "have the same network access as any other program on the user's computer." On a developer laptop that usually means SSH keys, cloud credentials, a browser profile and the agent's own config folders. I wrote last week about [Mops Stealer copying `.claude`, `.codex` and `.gemini` folders](/blog/mops-stealer-ai-coding-agent-folders-credentials-2026); a rotsquatted package running on the same machine would have the same reach with no phishing step at all.

Bloom's runtime figures make the scale concrete: it says the average agent installs about 70 packages a month, about 350 on developer endpoints, and that 6% of install attempts target packages that do not exist on the registry in use. Every one of those misses is a name someone could register.

## How this connects to the MCP supply chain

This has the same shape as another agent supply chain story from earlier this month. The [zotero-mcp-server hijack](/blog/zotero-mcp-server-hijack-pin-mcp-servers-2026) showed MCP clients auto-launching a compromised release because configs were unpinned. Rotsquatting shows skills auto-installing names nobody controls because instructions are unpinned. In both cases the agent is a faithful executor of a reference that was trustworthy when someone wrote it.

Bloom says it disclosed to the registries involved and defensively reserved more than 870 names with clearly marked placeholders where registry policy allowed it. Per its disclosure table, Docker Hub, npm and crates.io are holding names, while PyPI, RubyGems, GitHub, Open VSX and the VS Code Marketplace are not. So for a large share of the registerable names, the door is still open, and defensive registration by one researcher is not a fix anyone should rely on.

My view: the industry built skills as a convenience format and is now using them as a distribution channel. Distribution channels need the controls we already apply to packages, and the work falls on the teams running agents, because the marketplaces are not going to retrofit lockfiles onto English prose quickly. This is the same argument I make across my [AI security work](/ai-security): agent inputs that can trigger execution are code, whatever file extension they carry.

## What to do this week

1. **Inventory skills on every endpoint.** Search for `SKILL.md` under `~/.claude/skills/`, project `.claude/skills/` folders and the equivalent paths for the other agents your teams use. You cannot govern what you have not listed.
2. **Extract every install and fetch reference.** Grep those skills for `npx`, `uvx`, `pip install`, `npm install`, `git clone`, `curl` and bare domains, then check each name against its registry. Anything that returns "not found" is a live rotsquatting target; fix or delete the skill today.
3. **Pin what remains.** Rewrite skill commands to exact versions, commit hashes or digests, as Bloom recommends to skill authors. An unpinned `npx` line in a skill is an auto-update channel.
4. **Close the dependency confusion path.** Configure your private registry on every endpoint where agents run, scope internal package names, and alert when an internal name is requested from a public registry.
5. **Route agent installs through a package firewall or proxy** that blocks newly registered packages and names with no history, so a freshly claimed name cannot install on first request.
6. **Only load skills you control.** Follow Anthropic's guidance to use skills you wrote or got from a trusted source, fork third-party skills into an internal repo you review, and when you rename or move a repo, search for skills that still point at the old name.
