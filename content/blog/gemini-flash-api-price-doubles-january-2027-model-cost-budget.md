---
title: "Gemini Flash API Prices Doubled Today. Your AI Budget Assumed a Promo Price Was Permanent"
slug: "gemini-flash-api-price-doubles-january-2027-model-cost-budget"
date: "2027-01-01"
category: "AI"
excerpt: "As of January 1, 2027, Gemini 3.8 Flash and 3.6 Flash cost twice as much on Google's Gemini API: $1.50 per million input tokens and $7.50 per million output tokens, up from $0.75 and $3.75. The change was printed on Google's pricing page for months. The lesson is that model price is a dependency with an expiry date, and most AI products never tracked it."
tags: ["Gemini API", "Google Gemini", "LLM Pricing", "AI Cost Management", "Model Routing", "FinOps for AI", "Gemini Flash"]
readTime: "7 min read"
featured: false
---

Starting today, January 1, 2027, every token you send to Gemini 3.8 Flash or Gemini 3.6 Flash through Google's Gemini API costs twice what it did yesterday. [Google's pricing page](https://aistudio.google.com/docs/pricing) lists standard input at "$0.75 through December 31, 2026" and "$1.50 starting January 1, 2027", with output (thinking tokens included) going from $3.75 to $7.50 per million tokens, so any product built on Flash at the old rate just had its unit economics cut in half overnight.

Nothing about this was hidden. The dated prices sat on the pricing page for months, and the [Hacker News thread](https://news.ycombinator.com/item?id=51130664) that surfaced the change this week spent most of its energy arguing whether a promotional rate ending counts as a price hike at all. That argument misses the point for anyone running an AI product. The question is not whether Google was fair. It is why so many teams found out from a news post instead of from their own cost tracking.

## What changed in Gemini API pricing on January 1

The doubling is broad. According to Google's own table, Gemini 3.8 Flash and 3.6 Flash share identical prices, and every paid tier doubles together:

| Tier (per 1M tokens) | Input, old to new | Output, old to new |
|---|---|---|
| Standard | $0.75 to $1.50 | $3.75 to $7.50 |
| Batch | $0.375 to $0.75 | $1.875 to $3.75 |
| Flex | $0.375 to $0.75 | $1.875 to $3.75 |
| Priority | $1.35 to $2.70 | $6.75 to $13.50 |

Context caching doubles too. Cached input on the standard tier goes from $0.075 to $0.15 per million tokens, and cache storage goes from $0.50 to $1.00 per million tokens per hour on every tier. The same page shows the Gemini Robotics ER 2 preview models doubling on the same date, from $1.00 to $2.00 input and $5.00 to $10.00 output on the standard tier. [AI Weekly's summary](https://aiweekly.co/alerts/google-doubles-gemini-38-and-36-flash-api-prices-to-150750-per-million-tokens) adds that Gemini 3.8 Flash TTS doubles as well, with audio output going from $9.00 to $18.00 per million tokens. I could not confirm the TTS figures on the section of Google's page I read, so treat that one as reported.

What did not change: the free tier is still free, and the Flash-Lite models carry no dated increase. Google lists Gemini 3.5 Flash-Lite at $0.30 input and $2.50 output on the standard tier, and Gemini 3.1 Flash-Lite at $0.25 and $1.50 for text, with no January notice on either.

## Why this hits agents harder than chatbots

The detail that matters most is in the column header: output pricing "includes thinking tokens." A simple chat feature that reads a long prompt and writes a short answer is input heavy, so the doubling lands mostly on the cheaper side of the bill. An agent is different. Every reasoning step, tool call plan and retry is output, and output is the side that went from $3.75 to $7.50.

A worked example makes the size of it plain. Take a hypothetical workload of 100 million input tokens and 20 million output tokens a month on the standard tier:

- Yesterday on Flash: 100 × $0.75 plus 20 × $3.75 = $150.
- Today on Flash: 100 × $1.50 plus 20 × $7.50 = $300.
- Today on Gemini 3.5 Flash-Lite: 100 × $0.30 plus 20 × $2.50 = $80.
- Today on Flash via Batch: $150, the same as yesterday's standard rate, if the work can wait.

Double the output share and the gap widens, because output is where both the price and the agent's verbosity live. This is also why context caching storage doubling matters more than it looks: teams that lean on long cached system prompts for agents pay for that cache by the hour.

## What most coverage misses: the competitive math moved

The easy take is "Google raised prices, switch providers." [i10X News ran the numbers](https://i10x.ai/news/gemini-3-8-flash-pricing-doubles-jan-1-2027-openrouter-audit) against a December 25 snapshot of the OpenRouter catalog and found that on a 3:1 blended input to output rate, Gemini 3.8 Flash moves from $1.50 to $3.00 per million tokens. By its count, 211 of 335 rival models were already cheaper before the change and 237 are cheaper after, so 26 more models now undercut it. Among the examples it lists are xAI's Grok 4.3 at $1.25 input and $2.50 output, and DeepSeek V4 Pro at $1.32 and $3.96. That is one outlet's snapshot, not an independent benchmark, and price alone says nothing about quality.

That last part is the real trap. A cheaper model that fails your evals more often is not cheaper once you count retries, longer reasoning traces and human review. Switching on price alone trades a visible cost for an invisible one. The teams that handle today well are the ones that already had an eval suite they could point at a new model and get an answer by lunchtime. I made a similar argument when every lab [split its lineup into three tiers](/blog/tiered-frontier-models-flagship-is-dead-2026): the winning pattern is routing each task to the cheapest tier that passes, not picking one model for everything.

There is a second thing the "promo ended" debate glosses over. Several commenters in the Hacker News thread suggested the new rate simply matches what Google charges for newer models, which would make $1.50 and $7.50 the real Flash price going forward. That is speculation from commenters, not a Google statement, but it is the safer planning assumption. Budget on the new number, not on hope that the old one comes back.

## Treat model price as a dependency with an expiry date

Most engineering teams pin library versions, track certificate expiry and get alerts before a cloud commitment lapses. Very few track the price of the model their product runs on, even though it is often the single largest variable cost. Today is a cheap lesson compared with the same surprise hitting in the middle of a fundraise or an enterprise renewal.

The fix is boring infrastructure:

1. **Put the model behind a gateway, not a hardcoded ID.** A routing layer lets you move a task from Flash to Flash-Lite, or to another vendor, with a config change and an eval run instead of a deploy. It also gives you one place to measure cost per request. If you run one, secure it properly: I wrote earlier this week about [attackers draining LiteLLM gateways for provider keys](/blog/litellm-gateway-master-key-theft-ai-provider-keys-2026), and a gateway holding every key you own is worth protecting.
2. **Log tokens by type.** You need input, cached input, output and thinking tokens per feature, not one monthly invoice. Without that split you cannot tell whether a price change costs you 20 percent or 100 percent.
3. **Cap thinking budgets where you can.** If output now costs $7.50 per million and thinking counts as output, an agent that reasons for 4,000 tokens on a task that needs 500 is burning money on every call.
4. **Move async work to Batch or Flex.** At half the standard rate, today's Batch price for Flash equals yesterday's standard price. Nightly enrichment, evals, classification backfills and report generation rarely need an answer in two seconds.
5. **Calendar every dated price on every vendor page you depend on.** Google printed this date months ahead. Someone on your team should have had a reminder for December 1.

## What to do this week

- Pull last month's Gemini usage split by input, cached input and output tokens, and multiply by today's rates from [Google's pricing page](https://aistudio.google.com/docs/pricing) to get your real new run rate.
- Run your existing eval suite against Gemini 3.5 Flash-Lite and at least one non-Google model, and route every task that passes to the cheapest option.
- Set an explicit thinking budget on agent calls and measure how much quality you actually lose.
- Move any workload that tolerates minutes of latency onto Batch or Flex.
- Check how much you pay for cached context storage per hour and drop caches nobody hits.
- Add every dated price, deprecation and shutdown notice from your model vendors to a shared calendar. The same Google page already lists Gemini 2.5 Flash Image shutting down on March 15, 2027.

If you are building the controls around this, the [AI security hub](/ai-security) covers how I think about gateways, keys and agent permissions, which is where cost control and security end up being the same project.
