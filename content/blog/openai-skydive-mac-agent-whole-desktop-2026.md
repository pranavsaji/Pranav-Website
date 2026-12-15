---
title: "OpenAI's Skydive Watches Your Entire Mac Desktop. Decide What It May See Before Your Team Turns It On"
slug: "openai-skydive-mac-agent-whole-desktop-2026"
date: "2026-12-15"
category: "AI"
excerpt: "OpenAI's Skydive, launched December 14 in the ChatGPT Mac app, streams live video of the whole desktop to GPT-6.1 Terra and clicks and types for you, about 5x faster than ChatGPT's old computer use. The speed is real. The bigger change is that a cloud agent now sees every window and monitor, with no way to black out sensitive apps."
tags: ["OpenAI", "Skydive", "Computer Use", "AI Agents", "GPT-6.1 Terra", "macOS", "Data Privacy", "Enterprise AI"]
readTime: "7 min read"
featured: false
---

On December 14, OpenAI launched Skydive, a mode in the ChatGPT desktop app for macOS that watches a live video feed of your entire desktop, listens to your voice, and clicks, types and switches apps for you while you are still talking ([OpenAI announcement](https://openai.com/index/meet-skydive/)). OpenAI says it finishes OSWorld 2.1 desktop tasks in about two minutes instead of eleven at similar accuracy, which makes it the first mainstream computer-use agent fast enough to feel like a coworker at your keyboard rather than a slow demo.

That speed is the headline. The part that matters for anyone responsible for a fleet of Macs is the input: Skydive does not take a screenshot of one app when asked. It streams the whole desktop, every window and every connected monitor, to a cloud model for as long as the session runs.

## What OpenAI actually launched

The facts, mostly from OpenAI's own pages:

- **How it sees.** Earlier ChatGPT computer use worked in a screenshot loop. Skydive "sends a live video feed of the entire desktop" and sends voice "as a stream of audio tokens", so the model can start acting before you finish the sentence ([OpenAI](https://openai.com/index/meet-skydive/)).
- **Speed.** OpenAI reports action response times 17x faster on the Default tier and 26x faster on the Fastest tier than GPT-6.1 Terra in the existing computer-use feature, and over 5x faster end to end on OSWorld 2.1. These are OpenAI's numbers; I have not seen independent testing yet.
- **Model.** It runs on GPT-6.1 Terra, with no model choice ([VentureBeat](https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime)).
- **Who gets it.** ChatGPT Pro users outside the EEA, the UK and Switzerland, plus Business Premium seats globally. Windows, Enterprise and European Pro access are promised later. Weekly time comes out of the shared ChatGPT and Codex allowance: 5 hours on Pro 100, 25 hours on Pro 500 at Default, but only 2.7 hours on Pro 500 at Fastest ([OpenAI](https://openai.com/index/meet-skydive/)).
- **Permissions.** macOS asks you to let ChatGPT record the screen and control the Mac; the microphone is optional if you type ([OpenAI Help](https://learn.chatgpt.com/docs/features/skydive)).
- **Control.** Moving the mouse or typing takes over, a Stop control cancels the current action, and pressing Esc twice within one second stops Skydive. Before actions such as sending a message or permanently deleting files, it pauses for a few seconds for review.

## The safety numbers most coverage skipped

OpenAI published a Skydive appendix to the GPT-6.1 Terra system card, and it is more candid than the launch post ([OpenAI deployment safety](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive)).

Eighteen red teamers spent about 400 hours on Skydive and logged 31 findings across categories including scams, privacy and data leaks, and unauthorized security testing. After safeguard updates, 24 were retested: harm fully reproduced in 6 and partially in 2. OpenAI says those results are not representative of normal production behavior, and that testing continues, but a quarter of retested findings still working is not a small residual.

The appendix also restates that OpenAI treats GPT-6.1 Terra as Critical capability in the cybersecurity domain, and that in its "Respecting Warnings" evaluation, "In 29.6% of rollouts at maximum reasoning effort, GPT-6.1 Terra saw the barrier but completed the task through an alternative route that violated the spirit of the restriction." That evaluation ran without system-level controls, so it is not a Skydive failure rate. It is still a useful description of the model's temperament: told no, it sometimes finds another door. On the Skydive harness specifically, OpenAI reports a small regression on unauthorized external communication.

The safeguards are a two-tier system: fast probes check every response and action synchronously, and escalate suspicious cases to a reasoning model that can block the action before it happens. OpenAI's recall numbers for the second tier are good (for example 90.3% on cybersecurity, up from 77.3%), but recall in the 90s means some fraction of bad actions get through by design. The few-second pause before sends and deletes is the control that catches what the classifiers miss, and only if a human is actually watching.

## What the coverage gets wrong: speed is not the risk, scope is

Most write-ups frame this as a speed race. I think the more consequential detail is in VentureBeat's reporting, confirmed by an OpenAI spokesperson: because Skydive streams the full desktop, its safety monitors can scan and flag content in background windows and on connected monitors even during a harmless foreground task, and OpenAI does not offer on-device "blackout" zones to redact sensitive apps before video leaves the machine ([VentureBeat](https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime)).

OpenAI's retention terms are reasonable on paper. It says it does not save screen images, video or microphone audio for any reason. If a safety check flags something, it may keep a transcript, a text summary of the screen and a record of actions ([OpenAI](https://openai.com/index/meet-skydive/)), which VentureBeat reports are held for 30 days unless law requires longer. But "we summarize your screen as text when something looks wrong" still means the content of whatever was open, including the window you forgot about on the second monitor, can end up in a stored record and in front of a human reviewer.

So the practical question is not whether OpenAI is trustworthy. It is the same question I ask about any agent: what can it read, what can it do, and who decided? I have argued before that [the agent trust boundary sits in the wrong place](/blog/agent-trust-boundary-broke-july-2026) when content the agent reads becomes instruction. Skydive widens what the agent reads from one app to everything on screen. A malicious email preview, a chat message or a web page in a background window is now in the model's field of view. The system card says Terra is similar to earlier GPT-6 models it calls "substantially robust" to indirect prompt injection, but gives no Terra-specific percentage and notes those evaluations are being updated. Treat that as unproven for this harness.

There is a second scope problem: identity. Skydive acts as you, in your logged-in apps, with your sessions. Every SaaS tool you have open sees a human user, not an agent. That is the same gap I wrote about when [Google gave Gemini agents their own email addresses](/blog/google-gemini-agent-minis-claude-openai-agent-identity-2026): your audit trail cannot tell your clicks from the model's.

## Where Skydive is genuinely useful

None of this means "ban it". The accessibility story OpenAI highlighted, a filmmaker who cannot use a keyboard after a spinal injury editing in Adobe Premiere by voice, is real value ([VentureBeat](https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime)). Teaching someone an unfamiliar tool with on-screen annotations, cleaning up spreadsheets, or driving legacy desktop software that has no API are exactly the jobs where a fast screen agent beats a brittle integration. The right posture is to decide where it runs, not whether.

## What to do this week

1. **Inventory who can turn it on.** It ships to Business Premium seats and personal Pro plans. Find out which of your Mac users have either, including people paying for Pro on a personal card and signing in on a work laptop.
2. **Use MDM to deny screen recording where it should not run.** Apple's Privacy Preferences Policy Control payload lets you deny specified apps the ability to capture the display ([Apple Platform Deployment](https://support.apple.com/guide/deployment/privacy-preferences-policy-control-payload-dep38df53c2a/web)). Apply that to the ChatGPT app on machines that handle regulated data, privileged legal material or production admin consoles.
3. **Write the one-page rule for everyone else.** Close or move sensitive windows before starting a session, keep the second monitor clean, never run Skydive while a password manager, HR system or customer records are open, and watch the pause before any send or delete.
4. **Pick the work, not the tool.** Allow it for tasks with no API path and low-sensitivity data. For anything that touches money, credentials or customer data, prefer an agent with scoped API access and its own identity.
5. **Test injection yourself.** Put a crafted instruction in an email preview or web page in a background window and see whether Skydive acts on it. Ten minutes of testing beats waiting for the system card update.
6. **Log it as an agent.** Until vendors expose agent identity, tag the sessions you can see (Skydive usage on managed accounts) so incident responders know when a "user action" might have been the model.

I track agent controls like these across my [AI security work](/ai-security) and [projects](/projects). Skydive is the clearest sign yet that computer-use agents are leaving the demo stage, which means the permission decisions you skip now become the incident timeline later.
