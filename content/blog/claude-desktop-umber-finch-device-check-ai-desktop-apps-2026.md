---
title: "Claude Desktop's Hidden Umber Finch Check: Your AI Desktop App Can Run Code You Never Reviewed"
slug: "claude-desktop-umber-finch-device-check-ai-desktop-apps-2026"
date: "2026-12-30"
category: "AI"
excerpt: "Anthropic has removed Umber Finch, an encrypted, server-activated device check that ran in Claude Desktop for under 10% of consumer accounts from December 15 to 27, and says it is deleting the data. The lesson for teams is bigger than one vendor: an AI desktop app can pull and run code you never reviewed, so manage these clients like any other privileged endpoint software."
tags: ["Claude Desktop", "Anthropic", "Umber Finch", "Device Fingerprinting", "AI Governance", "Endpoint Security", "Privacy"]
readTime: "6 min read"
featured: false
---

Anthropic has switched off and removed a hidden device check, codenamed Umber Finch, that ran inside Claude Desktop for fewer than 10% of Free, Pro, Max and Ultra accounts between December 15 and 27, and says it is [deleting the data it collected](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude). It was found by an independent researcher reverse engineering the app, not announced by the company, and that is the part every team running AI desktop clients should think hard about this week.

I use Claude daily and I think Anthropic's goal here, catching account farms and resold access, is a legitimate one. The problem is not the goal. It is that a popular AI app could receive an encrypted payload from its vendor's server, decrypt it, and run system queries on a user's machine with no prompt, no toggle and no notice. That pattern is not unique to Anthropic, and most companies have no policy that covers it.

## What Anthropic says Umber Finch collected

Anthropic's help center article, titled "Removing a fraud prevention test from Claude," is the authoritative account. According to [Anthropic](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude), the test did not read chats, documents or anything typed, and it did not run on Team, Enterprise, API, Claude Code (terminal) or Claude for Government accounts. Depending on the device, it gathered:

- Hashed device identifiers, including hardware serial numbers and TPM public keys
- Processor, memory, graphics card and disk model
- Operating system version, disk encryption status and antivirus status
- Connection type, including whether a VPN or proxy was in use
- Time zone, language and country
- Whether the computer was remotely accessed or managed by an employer or school
- Whether tools used to disguise a device were present

The code is gone from stable 20.3155.2, latest channel 20.9373.0 and staggered channel 19.39161.8 or later. Anthropic also says a similar test ran in its mobile apps and is now off. Per [Unite.AI's report](https://unite.ai/liteloadercc-verifies-umber-finch-removal-from-claude-desktop), Addy Osmani of the Claude Code team said on December 27 that it was a test to catch account farms and resellers, that it "didn't read your chats," and that it had been turned off.

## How the device check actually worked

The detailed technical picture comes from the researcher who found it, LiteLoaderCC, who published [a report on GitHub](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/main/README.en.md). On Windows builds, the app shipped a fixed file, `resources/umber-finch.bin`. After a first party sign-in, Anthropic's server returned a challenge, a list of 26 requested checks and a 670 byte grant. The first 32 bytes of that grant served as an AES-256-GCM key, which decrypted a JSON descriptor and a 61,712 byte WebAssembly program.

Run in an offline test harness, that program issued 153 native queries and produced a 136 field report. The categories went beyond Anthropic's list: loaded modules, sessions, user names, Secure Boot and BitLocker state, the hosts file, listening ports, and signatures of hooking and virtual machine tools. It also included a five second counter of keyboard and mouse events, which counted events but did not record characters or coordinates.

Two caveats matter, and the researcher states both. The 153 and 136 figures describe what the component *could* request in a harness with placeholder inputs, not what Claude sent from real machines. And static analysis says nothing about how Anthropic stored or used the reports on its side. Anthropic has not confirmed the field count, and its own list is shorter. Where the two disagree, I treat Anthropic's list as what it says was collected and the researcher's list as what the code was capable of.

A separate tool from [LayoutXML](https://github.com/LayoutXML/Umber-Finch-check) reads local Claude Desktop records to tell you whether the check ran. It describes a remote switch, a set of `umber-finch*.json` marker files, and a module that only starts once the server sends a key. Its README lists the affected builds as shipping between December 15 and 28.

## What most coverage gets wrong

Most of the reaction has been about privacy: was Claude spying on me? That question has a fairly clear answer from Anthropic's own statement, and the data list, while broad, does not include conversations. The more durable lesson is about **software supply chain and change control**.

Think about what the architecture means for a security team. The binary you installed and perhaps scanned contained an encrypted blob. Whether that blob ran, and what it did, depended on a key the vendor's server chose to send to some accounts and not others. Your endpoint tooling saw a signed, trusted app. Your software review, if you did one, looked at a version whose real behavior on any given machine was decided later and remotely. That is the same shape as a feature flag, but with native system access and encrypted logic, which makes it far harder to audit.

AI desktop clients are a particularly sensitive case because of what they sit next to. I have written before about how [infostealers now target `.claude`, `.codex` and `.gemini` folders](/blog/mops-stealer-ai-coding-agent-folders-credentials-2026) and about [desktop agents that can watch the whole screen](/blog/openai-skydive-mac-agent-whole-desktop-2026). These apps hold tokens, connect to MCP servers and increasingly act on the machine. An app with that much reach that can also pull new native capability from a server needs to be governed as privileged endpoint software, not as a chat window.

It is also worth noticing what the exclusions tell you. Team, Enterprise, API and government accounts were left out. Whatever the reason, that suggests contract and plan type shape what runs on a device. If your staff use personal Pro or Max accounts on work laptops, they were in the population that could be tested, and your organization had no contract that said otherwise.

## Is fingerprinting for fraud prevention ever reasonable?

Yes, with conditions. Account farming and resale of AI access are real abuse problems, and device signals are a standard way to fight them. Banks and game platforms have done it for years. The difference is disclosure. A privacy policy line, a visible setting, or a statement in release notes would have turned this from a trust incident into an ordinary anti-abuse control. Anthropic has said publicly that the code was broader than the test needed, which is a fair admission. The fix I would want from every AI vendor is a public list of what any device attestation collects, a changelog when it changes, and a guarantee that managed or enterprise devices are never in scope without an admin setting.

## What to do this week

1. **Inventory AI desktop clients.** Find every Claude, ChatGPT, Gemini, Copilot and similar desktop app on managed machines, with versions. Treat them as privileged software in your asset register.
2. **Update Claude Desktop** to stable 20.3155.2 or later (or 20.9373.0 latest, 19.39161.8 staggered), per [Anthropic's guidance](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude). If you want evidence, run the read only [LayoutXML checker](https://github.com/LayoutXML/Umber-Finch-check), keeping in mind that a clean result is not proof because logs rotate.
3. **Move work use onto managed plans.** Personal consumer accounts on corporate laptops sat inside the tested group. Team or Enterprise plans were excluded and give you a contract to point to.
4. **Ask your vendors one question in writing:** can the desktop client download and execute code or checks that are not in the shipped, signed binary, and if so, what do they collect and how is that disclosed?
5. **Watch outbound traffic from AI apps** with your EDR or proxy, and alert on unexpected new endpoints after updates.
6. **Write a short policy** for AI desktop and agent clients: approved apps, approved account types, update cadence and who reviews new capabilities. My [AI security hub](/ai-security) collects related guidance on agent permissions and MCP.

Anthropic moved quickly once the module was found, and its disclosure is more specific than many vendors manage. But the next hidden capability may come from a vendor that is slower to own it. Govern the client, not just the model.
