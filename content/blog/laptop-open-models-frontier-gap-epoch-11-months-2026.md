---
title: "Laptop-Sized Open Models Trail the Frontier by 11 Months. The Gap That Matters Is 28 Months on Facts"
slug: "laptop-open-models-frontier-gap-epoch-11-months-2026"
date: "2026-12-24"
category: "AI"
excerpt: "Epoch AI found on December 22 that open-weight models under 40B parameters reach frontier capability about 11.2 months later, and that the gap is widening. The average hides the useful part: on agentic coding benchmarks the lag is five to seven months, while on factual recall it is 28.5 months. Use laptop models for work that runs on tools and context, and never for work that runs on memory."
tags: ["Open Weight Models", "Local LLMs", "Epoch AI", "Muse Glimmer", "Small Language Models", "AI Strategy", "Model Selection"]
readTime: "7 min read"
featured: false
---

On December 22, Epoch AI published an analysis showing that [the best open-weight models under 40 billion parameters have matched frontier capability an average of 11.2 months later since January 2024](https://epoch.ai/data-insights/laptop-open-models-eci-gap), with a 90% interval of 9.8 to 12.2 months. That is small enough to run on a 48GB MacBook Pro, which means the question for most AI teams is no longer whether a laptop can run a useful model, but which jobs it can be trusted with.

The headline number is the least useful part of the report. Read the benchmark breakdown and you get a much sharper rule for model selection, and a governance problem most security teams have not priced in.

## What Epoch actually measured

Epoch fits linear trends through record-setting models on its Epoch Capabilities Index (ECI), one line for the overall frontier and one for open-weight models under 40B parameters, then calculates for each day how much later the small-model line reaches the frontier line's level. Privately hosted variants are excluded, so this is about weights you can actually download.

Three findings stand out from the [Epoch data insight](https://epoch.ai/data-insights/laptop-open-models-eci-gap):

- **The gap is widening, not closing.** It was 6.3 months in January 2024 and 16.2 months in December 2026. Epoch estimates the frontier gains about 17.2 ECI points a year, against about 13.5 for under-40B models.
- **Frontier parity on a laptop is roughly a year out.** If the trend holds, a laptop-sized open model could match Claude Fable 5 around mid-2027, with a 90% interval of May to November 2027.
- **The current leader is days old.** The top under-40B record-setter is Meta's Muse Glimmer 1.5 at 30B parameters and an ECI of 156.3, released December 18. The frontier reference points are Claude Fable 5.2 at 172.1 and GPT-6.3 Astra at 174.8.

It is worth holding this next to Epoch's earlier work. In May, Epoch reported that [the most capable open-weight models of any size trailed closed frontier models by about four months](https://epoch.ai/data-insights/open-closed-eci-gap) in 2026. So the picture is: big open models are close behind, small open models are about a year behind, and the small-model gap is growing. When I wrote about [Kimi K3 reaching the frontier](/blog/open-weight-frontier-parity-kimi-k3-2026) in July, the open-weight argument was about models you need a data center to serve. This report is about models that fit in a backpack.

## Why the 11-month average misleads

Epoch also compared the best small models against the frontier on individual benchmarks, as of December 21. The spread is the story:

| Benchmark | What it tests | Lag behind frontier |
|---|---|---|
| FrontierCode 2.0 | Coding | 5.0 months (lower bound) |
| Terminal-Bench 4.1 | Agentic terminal work | 6.4 months |
| CritPt v2 | Hard reasoning | 6.7 months (lower bound) |
| SimpleQA Verified | Factual recall | 28.5 months |

On coding and agentic tool use, a laptop model is about half a year behind. On remembering facts, it is well over two years behind. Epoch's explanation is blunt: across 29 open models, log parameter count explains about 73% of the variance in SimpleQA Verified scores, while release date explains about 2%. Better training recipes are closing the gap on reasoning and tool use. They are barely moving recall, because knowledge lives in parameters and a 30B model has fewer of them.

Most coverage I have seen leads with "11 months" and stops. That number averages together two different kinds of capability that call for opposite deployment decisions.

### What this means for model selection

The practical rule falls straight out of the table. A small local model is a reasonable engine for work where the facts arrive in the context window: editing code in a repository it can read, running a terminal task, summarizing a document you hand it, extracting fields from a contract. It is a poor engine for work where the model has to supply the facts itself: answering policy questions from memory, naming the right API version, recalling a regulation or a CVE.

If you deploy a laptop model for the second kind of task, you should expect it to be confidently wrong more often than a frontier model, and the gap will not close on the same schedule as the coding benchmarks. Pair it with retrieval, give it the documentation, or route those questions to a larger model.

## The laptop test is better than I expected, with caveats

Epoch did not stop at benchmarks. It ran the top three small models on a 48GB MacBook Pro (M5 Pro) through a coding-agent task of about an hour, with at least 256,000 tokens of usable context. All three finished the coding portion within the hour. Generation speeds were 38.3 tokens per second for Muse Glimmer 1.5 at INT4 and 71.9 for Inkling 2 Mini, with a third-party quantized Qwen4 build reaching 157.4 in a speed-only test.

Quantization was close to free in its tests. Gemma 4 31B IT scored 145.9 at full precision and 145.4 at 4-bit, and Muse Glimmer 1.5 dropped from 156.3 to 154.7 at INT4, within the uncertainty of the scores. Meta's own figures for Muse Glimmer 1.5 point the same way: [it reports 2.0% average degradation for INT4 across 16 benchmarks](https://research.meta.ai/blog/muse-glimmer-1-5), and says 32GB of RAM is enough for a million-token context with 4-bit KV-cache quantization.

Two cautions. Epoch says plainly that the laptop test covers a single task and only three quantization comparisons, so neither result should be generalized to every workload. And Meta's benchmark numbers are vendor-reported. Treat them as a ceiling until your own evaluation confirms them.

## The security angle: the model is now on the endpoint

The licensing matters as much as the benchmarks. Muse Glimmer 1.5 ships under Apache 2.0 with full-precision, INT4 and NVFP4 weights, according to [Meta's announcement](https://research.meta.ai/blog/muse-glimmer-1-5), and the original Muse Glimmer arrived in August with [day-zero support in Transformers, llama.cpp and vLLM](https://huggingface.co/blog/muse-glimmer). A developer can download a capable coding agent and run it without a contract, an API key or a network call.

That is good news for data residency: prompts and code never leave the machine. It is bad news for any AI governance program built around a gateway. If your controls are a proxy that logs prompts to approved providers, a model running on a MacBook does not pass through it. Nobody signs a vendor agreement, nothing shows up in your SaaS discovery tool, and the model's tool calls run with the developer's own permissions.

I have written about how [Mops Stealer copies agent config folders](/blog/mops-stealer-ai-coding-agent-folders-credentials-2026) and how a [hijacked MCP server passed provenance checks](/blog/zotero-mcp-server-hijack-pin-mcp-servers-2026). Local models inherit the same supply-chain questions with fewer chokepoints: where did these weights and this quantized build come from, who published the inference engine, and what can the agent harness touch? Epoch's own fastest speed result used a third-party quantized build, which is a reminder of how much of the local ecosystem is community repackaging. For the wider picture of how we think about agent risk, see [AI security](/ai-security).

## What to do this week

- **Split your use cases by where the facts come from.** List the tasks you want local models for and mark each as "facts in context" or "facts from memory." Approve the first group for evaluation. Route the second to retrieval or a larger model.
- **Run your own eval before you trust a vendor table.** Take 50 real tasks from your codebase or ticket queue and run a current under-40B model at the quantization you would actually deploy. Compare against your current frontier model on pass rate and on confidently wrong answers.
- **Inventory local models on endpoints.** Ask your EDR or MDM team whether they can see llama.cpp, vLLM, Ollama or similar inference processes and large weight files on developer machines. You cannot govern what you cannot see.
- **Pin the weights you approve.** Record the publisher, exact repository, revision and file hash for each approved model and quantized build, the same way you would pin a dependency.
- **Put the agent harness, not the model, behind policy.** The model on the laptop is not the risk by itself. The shell, file system and network access its harness grants are. Scope those as tightly as you would for any cloud agent.
- **Plan for mid-2027.** If Epoch's trend holds, Fable 5 class capability on a laptop is roughly a year away. Decide now which workloads you would move on-device when that happens, and what controls they will need.
