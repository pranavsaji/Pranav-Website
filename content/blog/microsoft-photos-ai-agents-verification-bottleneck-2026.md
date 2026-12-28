---
title: "Microsoft's Agents Wrote 1,021 Commits for Windows Photos. The Hard Part Was Stopping Old Bugs Coming Back"
slug: "microsoft-photos-ai-agents-verification-bottleneck-2026"
date: "2026-12-28"
category: "AI"
excerpt: "Microsoft says AI agents wrote most of the new Windows 11 Photos Gallery front end, with 1,021 commits in five weeks. Its own write-up shows the real constraint was verification: agents kept reintroducing fixed bugs until the team added mechanical checks, a benchmark and stricter ownership."
tags: ["AI coding agents", "Microsoft", "Software verification", "Claude Code", "GitHub Copilot", "Engineering management", "Agentic development"]
readTime: "7 min read"
featured: false
---

Microsoft says the front end of the new Windows 11 Photos Gallery, which became the default Photos experience on November 16, was [written primarily by AI agents](https://commandline.microsoft.com/photos-app-front-end-rebuilt-with-ai-agents/), with the prototype reaching 1,021 mostly agent-written commits in five weeks. The more useful part of the story is what happened next: early builds had serious bugs, agents kept reintroducing bugs the team had already fixed, and the team had to slow down and rebuild how it verified work before it could ship.

The write-up, published on Microsoft's Command Line blog on December 22 by three Photos product and engineering leads, picked up wider attention after Jeff Teper, Microsoft's executive vice president of Apps and Agents, said the OneDrive and SharePoint teams have also adopted what he called human-agent software development. [Digital Trends](https://www.digitaltrends.com/computing/microsoft-ai-agents-coding-onedrive-sharepoint-windows-11/) and [Computing.net](https://computing.net/microsoft-used-ai-to-rebuild-windows-11-photos-then-had-to-slow-down/) covered it on December 27 and 28. Most headlines focused on "AI wrote your Photos app." I think the headline number is the least interesting thing in the post.

## What Microsoft actually built with agents

The facts, as Microsoft tells them:

- **Late 2024 and early 2025**: engineers prototyped with GitHub Copilot in VS Code. Agents needed step by step guidance and struggled with large tasks.
- **March 2026 hackathon**: the team asked whether it could restart with a desktop only app built and maintained by agents. By the end of the week it had a working app. It switched to the new codebase on March 18.
- **Tools**: work began in Claude Code and moved to GitHub Copilot in May, using models from both Anthropic and OpenAI. The existing data platform stayed; only the user facing layer was rebuilt.
- **June onward**: a shared system moved work from triage to merge. Agents pick up approved backlog items, plan, build, test, answer PR comments, watch CI gates, and publish for final human approval.
- **Feedback loop**: roughly 3,700 pieces of in-app feedback arrived after October, and agents help triage them into work items.

Two caveats matter. The 1,021 commits figure covers the prototype's first five weeks and is Microsoft's own number. And neither Microsoft nor the coverage says what share of the shipped code, or of OneDrive and SharePoint code, is agent-written. Digital Trends notes Microsoft has not disclosed that.

## Why the agents kept reintroducing fixed bugs

The authors are candid. Early builds were inconsistent, with bugs like thumbnails that stopped loading as you scrolled. Agents repeatedly brought back bugs that were already fixed. The team added hundreds of tests, which also meant hundreds of new tests that could break.

Their diagnosis is not "the model is bad." It is organizational: "We had given everyone tools to move faster but hadn't restructured the work to compensate." Faster individuals produced more conflicting changes. An agent starting a new task does not remember why a previous agent changed a line, so a fix that lives only in someone's head, or in a closed PR thread, is invisible. Their first written principle captures it: "What the agent cannot see does not exist."

The sentence I would put on every engineering leader's wall is this one: "Turns out the limit on agent-written code is how fast you can verify it." It matches what I argued about the [OpenAI Poincaré claim](/blog/openai-poincare-claim-verification-bottleneck-2026) and what the data showed when [free coding agents produced more projects but not more finished papers](/blog/coding-agents-more-projects-not-more-papers-2026). Generation got cheap. Checking did not.

## The guardrails that made it shippable

What makes this post worth reading is that it lists concrete controls rather than vibes. In order of how much I would copy them:

### 1. Prefer a check over another paragraph of instructions

Their policy when an agent struggles is to "add the missing tool or check instead of writing more instructions." When a review exposed ambiguous rules about which layer code belonged in, they rewrote the instructions and added an automated check. Instructions files decay and get ignored as they grow. A failing check does not.

### 2. Mechanical architecture enforcement

The app shell, individual views and shared code are kept separate, and automated checks enforce those boundaries. A pre-PR step runs six specialist reviewers in parallel, covering accessibility, localization, design tokens, layer boundaries, messages between frames, and SQL. That is a sensible pattern: narrow reviewers with one job each beat one general "review this diff" prompt.

### 3. A benchmark that cannot be gamed by noise

The scroll benchmark runs a fixed library of about 47,000 local photos at controlled speeds and reports missing thumbnails next to frame timing, because, in the authors' words, "A smooth frame rate can still mean a screen full of gray placeholders." The interpretation step only reports a difference when repeated runs do not overlap and the gap exceeds the noise measured by comparing a build against itself. They added that because agents tended to report noise as improvement. If you let agents optimize against a metric, you need this kind of statistical floor or they will happily "win" on randomness.

### 4. Known-good test data

Tests run against a photo library with known contents, because a page that opens is not proof the page is right. This is the same lesson as every data pipeline: assert on content, not on the absence of a crash.

### 5. Ownership by system, not by page

Engineers moved from owning pages to owning a system across the whole app, for example one person wiring telemetry everywhere. When agents make it cheap to touch every file, someone has to own each cross-cutting concern or conflicting changes multiply.

### 6. Humans keep the two decisions that matter

People decide what enters the backlog and give final approval. Cross-discipline reviews have researchers, designers, engineers, PMs and content designers walk core tasks in the running app and rate each green, yellow or red. The authors also built three navigation designs and let usability testing pick the left sidebar. "Taste matters more now than ever," they write.

## What most coverage misses

The consumer framing ("your PC runs AI-written software") misses three things that matter to anyone running an engineering org.

**First, the slowdown was the point.** For a few weeks the team moved more slowly than during the hackathon, removed features, and focused on quality and performance. That is the honest cost curve of agentic development: a burst, a quality crash, then an investment in verification that makes the speed sustainable. Teams that budget for the burst but not the crash will ship the crash.

**Second, the agent knowledge base is a living artifact with an owner.** About 30 reusable skills cover running the app, screenshots, telemetry and turning a Figma link into code with the team's components. Agents write notes after each task about where they got stuck, and engineers review those notes to improve guidance. That is a feedback loop on the agents themselves, not just on the code.

**Third, there is a security angle nobody mentioned.** The same pipeline that lets agents pick up backlog items, answer PR comments and watch CI is a pipeline where untrusted text (in-app feedback, bug reports, issue comments) flows toward an agent that can write code. Microsoft's post does not discuss prompt injection, and I am not claiming they have a gap; they may simply not have written about it. But if you copy the triage-to-merge loop, the feedback intake is now an input to a code-writing system and needs the same treatment I described for [agents that read hostile inputs](/blog/coding-agents-hostile-inputs-git-exfiltration-2026). Human final approval helps, but reviewers skim when volume is high.

## What to do this week

- **Count your reintroduced bugs.** Tag regressions that reopen a previously fixed issue. If agents write a large share of your code, that number is your first signal that context is not reaching them.
- **Convert your top three instruction rules into checks.** Pick the rules agents break most and enforce them in CI (layer boundaries, banned imports, required tests). Delete the prose once the check exists.
- **Add a noise floor to any metric agents optimize.** Run the baseline against itself, record the spread, and reject "improvements" inside it.
- **Assign owners for cross-cutting systems**: telemetry, accessibility, localization, data access. One human per concern, across the whole codebase.
- **Write one regression test per fixed bug, and make agents read the failure.** A fix the agent cannot see in a test or a check does not exist for the next agent.
- **Treat feedback and issue text as untrusted input** before you let an agent act on it, and keep a human approval gate on merges. My [AI security page](/ai-security) collects the controls I use for this.
