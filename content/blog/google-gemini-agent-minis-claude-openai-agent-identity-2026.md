---
title: "Google's Gemini Agent Now Runs Claude and OpenAI. The Bigger Change Is Agents With Email Addresses"
slug: "google-gemini-agent-minis-claude-openai-agent-identity-2026"
date: "2026-12-11"
category: "AI"
excerpt: "On December 9, Google rolled its Gemini agent out to businesses worldwide, with Claude Opus 5.5 and Sonnet 5.5 available now and OpenAI models due in preview next week. The model menu is the headline, but the lasting change is team minis: agents with their own corporate identity and email address. Here is what that means and what to set up before you switch it on."
tags: ["Gemini Agent", "Google Workspace", "Multi-Model AI", "Agent Identity", "Non-Human Identity", "Enterprise AI", "AI Governance"]
readTime: "7 min read"
featured: false
---

On December 9, Google started rolling its Gemini agent out to businesses of every size, and it now lets administrators run Anthropic's Claude Opus 5.5 and Claude Sonnet 5.5 inside it, with OpenAI models entering preview next week. Most coverage treats that as a model story. I think the more consequential part is quieter: Google's new "team minis" are agents that get their own verified corporate identity, their own Drive and Calendar, and an email address at `@agents.yourcompany.com`.

When an agent has a mailbox, it is no longer a feature. It is a coworker, and your identity, access and offboarding processes need to treat it like one.

## What Google actually announced

The announcement came in three posts on the same day. In his [CEO letter](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion), Sundar Pichai described the product as "a shift from wanting Gemini to know things to wanting Gemini to do things," and wrote that "no single model fits every job." Thomas Kurian's [Google Cloud post](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent) carries the details:

- The agent is optimized for Gemini 4 Neon and routes dynamically across Gemini 4 Argon and Gemini 4 Hydrogen for other work.
- "Your administrators can opt in to Anthropic Claude Opus 5.5 and Claude Sonnet 5.5 on Google Cloud today," with OpenAI models "rolling out inside the Gemini agent in preview next week."
- Every agent task runs in "an ephemeral, unprivileged micro-VM sandbox provisioned specifically for that job," with an Agent Gateway inspecting outbound tool calls and Model Armor screening inputs and outputs for prompt injection and data leakage.
- Databricks and Snowflake querying is in preview, alongside connectors for Jira, Microsoft 365, Salesforce, ServiceNow and Slack.
- Regional residency and compliance controls for regulated industries are "expanding in early 2027."

The [Workspace announcement](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace), written by Yulie Kwon Kim and Chandu Thota, defines the two kinds of minis. Personal minis work under your own Workspace identity, can only touch what you grant them, and cannot send external communications without your explicit approval. Team minis are shared coworker agents for a standing function or project, and each gets its own verified Workspace account, an address like `name@agents.yourcompany.com`, Drive storage, a Calendar and a cloud computer. A new team mini starts with zero access to private data; you grant access by sharing folders, forwarding threads or inviting it into a Chat space. Team mini creation is off by default for enterprise organizations.

The same post contains the line I would pin above every agent rollout: "Unconstrained agency is a risk no business can accept."

## Why the multi-model menu matters less than it looks

Running Claude and OpenAI models inside a Google agent is a real competitive shift, and [VentureBeat's write-up](https://venturebeat.com/orchestration/google-launches-its-gemini-agent-for-workspace-with-support-for-anthropic-openai-and-new-minis-for-individual-employees) quotes Kurian framing it as "cost optimization for intelligence." But for most teams, model choice inside one runtime is a continuation of a trend I wrote about in July, when [every frontier lab split its flagship into tiers](/blog/tiered-frontier-models-flagship-is-dead-2026). Routing work to the right model is becoming a default capability, not a differentiator.

What the menu does change is the shape of the buying decision. When Computerworld covered the October launch (republished by [CIO.com](https://cio.com/article/4232839/google-wants-to-be-the-gatekeeper-for-enterprise-ai-agents-2.html)), analyst Carmi Levy said Google is trying to become "the gatekeeper of the new enterprise operating system" by separating the agent from the model. That is the right read. You are no longer choosing a model vendor; you are choosing who owns the orchestration layer, the memory, the connectors and the audit log. The models become interchangeable parts underneath, and the agent platform becomes the thing that is hard to leave.

So the useful question is not "Claude or Gemini?" It is "whose control plane do I want my agents' identities, permissions and history to live in for the next five years?"

## Agents with mailboxes are non-human identities, and most programs are not ready

Security teams have spent the last few years learning that service accounts and API keys outnumber people and are poorly governed. Team minis add a new category that sits between a service account and an employee. It has a name, an inbox, a calendar, files, and a team that grants it access by sharing folders and threads, much as you would onboard a new hire. Google itself describes minis as coworker agents.

That framing is honest, and it cuts both ways. If a mini is like a new hire, then it needs everything a new hire gets from IT and security, and several things a new hire does not:

### Joiner, mover, leaver for agents

Who approves creating a team mini? Who is its accountable owner when the person who built it changes roles? What happens to its mailbox, its Drive and its memory when the project ends? Human offboarding is triggered by HR. Nothing equivalent triggers for an agent unless you build it.

### Access that only grows

The Workspace post describes access being granted by sharing folders and forwarding threads. That is easy to grant and almost never revoked. Shared Drive permissions on human accounts already drift; an agent that is useful to a whole team will collect access from everyone who wants its help. Plan periodic access reviews for agent accounts from day one.

### An inbox is an inbound attack surface

A team mini with an email address can receive email. Anything that reads untrusted content and can also act on private data and communicate outward is the exact combination I described in the [lethal trifecta post](/blog/lethal-trifecta-ai-agents). Google's controls (sandboxing, Agent Gateway, Model Armor, approval gates before outreach) are aimed squarely at that problem, and they are a meaningful start. They are also new, and Google has not published independent testing of them. Treat them as defense in depth, not as a reason to give an agent with a public-facing inbox broad access.

## What the launch coverage skips

Three details in Google's own posts deserve more attention than they got.

**Some governance controls are not there yet.** The Workspace post says custom DLP policies are "coming soon," and residency and compliance controls roll out progressively in early 2027. If you are in a regulated industry, that is your timeline, not December 9.

**The accuracy numbers are Google's own.** The Cloud post's figures, such as "nearly 4x more accurate" and "up to 33% lower latency," come from "our own benchmarks." VentureBeat notes there are no independent benchmarks yet of multi-hour, cross-application reliability. That is fine for a launch, but it means your pilot is the evaluation.

**Third-party models add a data question.** Once an admin enables Claude or OpenAI models inside the agent, the same prompt and the same connected data can be handled by models from three different labs. Google states that enterprise data and prompts are not used to train or fine-tune Google's foundation models. Before enabling the third-party options, have your legal and privacy team confirm which terms govern data processed by those models in this setup. I have not seen that spelled out in the launch posts, and I would not assume it.

The good news is that Google built several of the right defaults: team mini creation off for enterprises, zero default access, admin controls over which models are permitted, and tool calls "logged and attributed to the agent identity for auditability." The work left for you is process, not technology.

## How this fits the broader agent picture

Pichai's "know things" to "do things" line is the whole shift in one sentence. I have argued before that the [governance gap for agentic AI](/blog/agentic-ai-governance-gap-2026) is mostly an identity and accountability gap, and this launch makes that concrete. An agent with a name and a mailbox is easy for employees to understand and easy to trust too much. The [AI security](/ai-security) work that matters here is unglamorous: inventories, owners, access reviews and audit logs for things that are not people.

## What to do this week

1. **Leave team minis off** until you have an owner-approval process. Google ships them off by default for enterprise orgs; do not flip that switch for a pilot group without a named accountable owner per mini.
2. **Decide model policy before users ask.** Use the admin console's model controls to permit only the models your legal team has cleared, and record why.
3. **Add agent accounts to your identity inventory.** Treat `@agents` addresses as a distinct identity class in your IdP and SIEM, with a required human owner and an expiry or review date.
4. **Lock down inbound mail to agent addresses.** Restrict who can email a team mini, ideally to internal senders only, until you have tested how it handles hostile content.
5. **Run a small red-team pass in the pilot.** Send a test mini a document or email with embedded instructions and check whether the approval gates and Model Armor catch it. Write down what happened.
6. **Put the early 2027 residency and DLP dates on your calendar** if you are regulated, and keep sensitive data out of the agent until those controls arrive.
