---
title: "Mops Stealer Copies Your .claude, .codex and .gemini Folders. Treat Agent Configs Like a Password Vault"
slug: "mops-stealer-ai-coding-agent-folders-credentials-2026"
date: "2026-12-14"
category: "AI Cybersecurity"
excerpt: "Mops Stealer, spread through more than 3,500 fake GitHub repositories, copies the entire .claude, .codex and .gemini folders from infected Windows machines. Those folders can hold AI agent login tokens, MCP server definitions and secrets approved in past sessions, so an infostealer hit on a developer laptop is now an AI identity incident too."
tags: ["Mops Stealer", "Infostealer", "Claude Code", "Codex CLI", "Gemini CLI", "AI Agent Credentials", "MCP Security", "Developer Endpoint Security"]
readTime: "7 min read"
featured: false
---

A Windows infostealer called Mops Stealer, spread through at least 3,560 malicious GitHub repositories, now copies the entire `.claude`, `.codex` and `.gemini` folders from a victim's user profile, according to [Socket's analysis](https://socket.dev/blog/github-mops-stealer). Those are the configuration folders for Claude Code, OpenAI's Codex CLI and Google's Gemini CLI, and on Windows the Claude Code folder is where the login credential lives, so one infected laptop can hand an attacker a working AI agent identity plus a map of what that agent is allowed to reach.

Most of the coverage has focused on the scale of the GitHub campaign. The more durable lesson is that AI coding agents have quietly turned a dotfolder in every developer's home directory into a credential store, and few security programs inventory it, monitor it or know how to revoke what is in it.

## What happened in the Mops Stealer campaign

Socket's researchers counted more than 3,500 malicious repositories across more than 350 accounts, with a final tally of at least 3,560 repositories and 220 lure families. The lures were Roblox scripts, game cheats, cracked software, emulators, crypto trading bots and tools for running AI models locally. About 95% of the repositories were created in a single 22-hour window ending on November 25, and at peak the operators created 162 forks in one minute. Most accounts had been registered months earlier and sat idle for a median of 66 days before use, a pattern built to defeat checks that distrust brand-new accounts.

The repositories looked alive because they were made to. Source repositories averaged 75 stars within a day, most from campaign accounts, and a GitHub Actions workflow committed a change every hour. The payload was a Windows installer inside a password-protected archive, and Socket notes the password exists "to keep automated scanners from seeing the executable inside." GitHub counted at least 2,446 downloads of the archives Socket could see. Nobody knows how many led to infections, a point [CSO Online's report](https://www.csoonline.com/article/4258449/over-3500-malicious-github-repos-expose-blind-spots-in-supply-chain-defenses.html) also makes. GitHub has since deleted the campaign accounts.

The stealer itself is broad: browser data from 76 Chromium-based and 8 Gecko-based browsers, 59 desktop wallets, 85 wallet extensions, password manager and authenticator extensions, Discord and Telegram sessions, VPN configs, FileZilla, ngrok and AnyDesk credentials. And then this, in Socket's words: "it simply extracts the entire `%USERPROFILE%\.claude`, `%USERPROFILE%\.codex`, and `%USERPROFILE%\.gemini` folders."

This was not the first wave. AIR Security's [TrojanPony write-up](https://www.air.security/blog-posts/trojanpony) from November 26 describes fake "improved" copies of popular coding agent skills carrying the same malware family, with 413 trojanized skill copies still public after the original account was deleted. The attacker also used a stolen developer GitHub token to commit the kit into 20 legitimate repositories and added a workflow that sent CI secrets to a Telegram chat.

## Why the agent folder is worth stealing

Copying a whole folder is crude, but it works because of what these tools keep on disk.

### Claude Code

Anthropic's [authentication documentation](https://code.claude.com/docs/en/authentication) is explicit. On macOS, credentials go into the encrypted Keychain. On Linux, they live in `~/.claude/.credentials.json` with file mode `0600`. On Windows, they are stored in `%USERPROFILE%\.claude\.credentials.json` and "inherit the access controls of your user profile directory." That protects the file from other users on the machine. It does nothing against malware running as you, which is exactly what an infostealer is. So a Windows developer who signed in through Claude Code's login flow loses that login when Mops copies the folder.

### Codex CLI

OpenAI's [Codex authentication docs](https://learn.chatgpt.com/docs/auth) say Codex caches login details in "a plaintext file at `~/.codex/auth.json` or in your OS-specific credential store," controlled by the `cli_auth_credentials_store` setting (`file`, `keyring`, `auto` or `ephemeral`). The docs add a line every developer should read: "treat `~/.codex/auth.json` like a password: it contains access tokens."

### Everything else in the folder

The login is only part of it. The Cloud Security Alliance's [research note on the campaign](https://labs.cloudsecurityalliance.org/research/csa-research-note-mops-stealer-ai-agent-config-theft-2026121/), published December 13, points out that agent folders also hold MCP server definitions that name the internal systems an agent can reach and sometimes embed tokens directly, settings files that can capture secrets from commands a user approved, installed skills and plugins, and local session history. The note also flags that Gemini CLI can keep API keys in a `.gemini/.env` file and that where its OAuth credentials sit varies by version, so check each host rather than assuming.

Put together, the folder answers three questions an intruder normally has to work for: which AI accounts does this person have, which internal tools are wired to them, and what has this person been working on lately.

## What most coverage misses

The campaign is being described as gamer bait, and the lures were. But developer laptops are where personal and work lives overlap, and the same machine that downloads a Roblox executor on a Saturday runs a coding agent with organization credentials on Monday. Lalit Rawat, CISO at Kanerika, put it well in the CSO piece: "A developer's laptop is a key ring for the rest of the company."

Three things follow that I do not see in most incident playbooks yet.

**Infostealer response does not cover agent tokens.** The usual response to an infostealer hit is to reset browser passwords, kill browser sessions and rotate cloud keys. AI provider logins, agent OAuth sessions and tokens referenced inside MCP configs are usually not on that list. [StepSecurity's guidance](https://www.stepsecurity.io/blog/mops-stealer-detection-claude-developer-machines) is to reimage and rotate GitHub tokens, cloud keys and AI provider API keys from a clean device. Signing out locally on the infected machine is not revocation.

**MCP configs turn one stolen token into many.** I wrote about the risk of tools an agent trusts in [the MCP poisoning post](/blog/mcp-poisoning-attack-defense-2026). The stealer version is simpler: if your MCP config hardcodes a Jira, database or internal API token, the attacker does not need to talk to the agent at all. They just read the config.

**Skills are now a delivery channel.** TrojanPony shows attackers repackaging popular agent skills with native binaries inside. Last week I covered [websites that try to talk coding agents into pushing your repo elsewhere](/blog/coding-agents-hostile-inputs-git-exfiltration-2026). Skills are the same trust problem one step earlier: code you install into the agent rather than text the agent reads.

None of this means coding agents are uniquely unsafe. A browser profile is just as valuable to a stealer. The difference is that security teams already know the browser is a credential store, and most have not yet put the agent folder in the same bucket.

## What to do this week

1. **Add agent credentials to your infostealer playbook.** On any confirmed or suspected infostealer infection on a developer machine, revoke Claude, OpenAI and Google AI sessions and keys server-side, rotate every token named in MCP configs, and rotate GitHub tokens. Do it from a clean device, then reimage.
2. **Move Codex off plaintext storage.** Set `cli_auth_credentials_store` to `keyring` on managed machines, per OpenAI's docs, so `auth.json` is not sitting in the folder a stealer copies.
3. **Prefer short-lived credentials for Claude Code on Windows and Linux.** Anthropic documents an `apiKeyHelper` setting that runs a script to fetch a key, which lets you issue short-lived tokens from a vault instead of keeping a long-lived login on disk. Use `forceLoginOrgUUID` in managed settings so personal accounts cannot quietly stand in for work ones.
4. **Get secrets out of MCP configs.** Reference environment variables or a secrets manager instead of pasting tokens into config files, and scope each MCP token to the least it needs.
5. **Classify agent folders as sensitive in EDR and DLP.** Alert when a process other than the agent itself reads `.claude`, `.codex` or `.gemini`, and hunt for the Mops indicators Socket and StepSecurity published, including outbound traffic on TCP 406, 408 and 1488.
6. **Allowlist skills and plugins.** Block skill folders that ship `.exe` or `.dll` files and treat "improved" forks of popular skills as untrusted until reviewed.
7. **Inventory who runs agents on unmanaged or shared machines.** If a developer uses the same Windows box for games and for work, that is the exposure this campaign was built for.

If you are building a broader program around agent identity, my [AI security hub](/ai-security) collects the related posts on agent trust boundaries, MCP and coding agent attacks.
