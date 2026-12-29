---
title: "Attackers Are Emptying LiteLLM Gateways of AI Provider Keys. Your Master Key Is the Real Perimeter"
slug: "litellm-gateway-master-key-theft-ai-provider-keys-2026"
date: "2026-12-29"
category: "AI Cybersecurity"
excerpt: "Two separate crews have been caught stealing AI provider keys from LiteLLM gateways: one minted a $1 million virtual key after pulling the master key from a compromised Kubernetes pod, the other used blind SQL injection on internet-facing proxies. Patch to the December 18 fixed versions, set a separate salt key, keep the master key out of application pods and revoke stolen keys at the provider."
tags: ["LiteLLM", "AI Gateway", "LLMjacking", "API Key Theft", "MCP Security", "Kubernetes Security", "AI Security"]
readTime: "7 min read"
featured: false
---

An attacker who broke into a company's Next.js front end found the LiteLLM master key in the environment, used it to mint a virtual key with a $1,000,000 budget, and then read the gateway's database directly to recover the real OpenAI, Anthropic and Gemini keys behind it. That is one of two campaigns against LiteLLM gateways that [Lupovis documented on December 21](https://www.lupovis.io/blog/litellm-gateways-ai-provider-keys-two-crews), and [The Hacker News](https://thehackernews.com/2026/12/react2shell-attacker-steals-litellm.html) brought it to a wider audience on December 28. Taken together with [Symantec's Mooncrack report](https://www.security.com/threat-intelligence/mooncrack-ai-gateway-credential-theft) from December 17, it confirms what many of us expected: the AI gateway is now a named target, and the master key is the single secret that decides how bad a breach gets.

If your team runs LiteLLM, or any proxy that holds provider keys and hands out its own, this post is for you.

## What happened in the LiteLLM attacks

Lupovis, a deception and sensor company, describes two unrelated crews. Its own framing of LiteLLM is blunt and accurate: "a key vault with an HTTP API in front of it."

### Crew one: in from the front end, out with the keys

The first crew operated from 172.86.86[.]97 and, per Lupovis, had previously run React2Shell (CVE-2025-55182) exploitation at scale. The victim was a Turkish company running LiteLLM, PostgreSQL, Redis and the Infisical secrets manager in one Kubernetes cluster. The attacker came in through the Next.js front end and worked through 53 numbered payload stages. Lupovis says the operator was on the server by 16 November 2026, and that one stage queried spend logs from September, which suggests the intrusion started earlier.

The stages that matter for defenders:

- **Stage 2** used the master key from the environment to call the gateway's admin APIs.
- **Stage 3** created a virtual key labelled as an audit key, with a $1,000,000 budget, no model restrictions and a 30 day lifetime.
- Because the API masks provider keys in responses, the operator **read the database directly** with the `pg` driver.
- **Stages 15 to 23** went after Infisical, using the application's machine identity to read production secrets.
- **Stage 27** validated the haul against the providers: nine working keys, two each for Anthropic, OpenAI, Gemini and Replicate, and one for ElevenLabs.
- **Stage 51** pulled cash, deposit and loan data, which Lupovis reads as someone "sizing a company for extortion or fraud."

By 18 November a follow-on script was testing Claude models in a second organization's cluster with the prompt "Reply with exactly: CL_OK." That tiny prompt is worth remembering. It is what key validation looks like in your spend logs.

### Crew two: blind SQL injection from the internet

The second crew, from 15.235.119[.]50, targeted internet-facing gateways with CVE-2026-42208, a critical SQL injection in LiteLLM's API key verification that was published on 24 April 2026. Lupovis found the operator had saved the fix commit and then extracted encrypted provider credentials character by character. The recovered values look like ciphertext, which sounds reassuring until you read the next line: the operator's helper code falls back to the master key when no salt key is set. As Lupovis puts it, "If the deployment never set `LITELLM_SALT_KEY`, the master key decrypts everything."

### Mooncrack: a playbook, not a one-off

Symantec's honeypot saw a third actor, from 192.255.229[.]92, send 267 requests between October 10 and 16. Over that week it sprayed default bearer tokens such as `sk-1234` and `sk-litellm-master` at `/key/list` and `/config` within seven seconds, tried SSRF through `/health/test_connection` toward the AWS metadata address, fired Python payloads at five MCP tool endpoints inside a 700 millisecond window, and put `UNION SELECT` statements in the Authorization header. Symantec's conclusion: the attacker "was working from a prepared playbook for AI gateways rather than a single known weakness," with "at least a human-in-the-loop element." None of the payloads executed on the honeypot, so this one is evidence of intent and tooling, not of a confirmed victim.

## Why the AI gateway is such a good target

An AI gateway concentrates three things attackers want in one process: real provider keys, the power to issue new keys, and network reach into whatever the proxy can talk to. Steal one master key and you get all three.

Exposure is not small. Lupovis counted 7,795 internet-facing hosts with "LiteLLM" in the page title on 21 December, 1,891 of them in the United States. And on December 18 the maintainers shipped [five security advisories](https://thehackernews.com/2026/12/critical-litellm-proxy-flaws-enable.html), including [GHSA-6g5v-v6mm-qqfv](https://github.com/BerriAI/litellm/security/advisories/GHSA-6g5v-v6mm-qqfv), rated CVSS 9.9. In that bug, a form Content-Type written in mixed case made the authentication layer see an empty body while the route handler parsed it as JSON. Any holder of a valid virtual key, even one limited to a single model, could redirect a provider request to an address of their choice (exposing the provider key) and read the proxy's environment variables, including the master key. There are no public reports of that specific flaw being exploited yet, but it lands on exactly the secret both crews were after.

## What most coverage gets wrong

The headline number is the $1 million virtual key. It is a striking detail, but I think it points people at the wrong control. Budgets on virtual keys are a billing feature. An attacker holding the master key can create a key with any budget they like, so no budget setting would have stopped crew one.

Three points matter more:

1. **Encryption at rest did not help.** In crew one the keys were readable by the application, so the attacker read them as the application. In crew two the encryption key and the admin key were the same secret. Encryption that shares a key with the thing you are protecting is a formality.
2. **The gateway was not the first thing breached.** Crew one entered through an unrelated web front end and moved sideways inside the cluster. The gateway is only as safe as the most exposed workload that can read its master key. That is a Kubernetes and secrets design problem, not a LiteLLM problem.
3. **Rotating in LiteLLM is not revocation.** Lupovis makes this point directly: if provider keys were stolen, rotating them inside the gateway leaves the stolen copies valid. You have to revoke at OpenAI, Anthropic, Google and every other provider.

There is also a patch latency lesson. Lupovis notes that a critical fix took eight months to spread across the internet. Self-hosted AI infrastructure is often stood up by a platform or ML team outside the normal vulnerability management loop, and it shows. I made a similar argument about MCP servers in [the Zotero MCP hijack post](/blog/zotero-mcp-server-hijack-pin-mcp-servers-2026): the tooling around models gets deployed like a weekend project and attacked like production.

## How to harden a LiteLLM gateway

Lupovis and Symantec both published recommendations, and they agree on the essentials. This is the order I would work in.

### Patch and check the version line

Upgrade to 1.108.33, 1.112.9, 1.113.7, 1.114.1 or later on your line, per the advisory. The Hacker News notes that 1.108.21 and 1.111.1 closed only one route and remain exposed to the other advisories, so "we patched in November" is not an answer until someone checks the exact version.

### Separate the keys

Set `LITELLM_SALT_KEY` to a unique value that is not the master key. If the master key ever lived in a file, a ConfigMap or a pod environment that another workload could read, rotate it. Do not give application pods the master key at all. Give them scoped virtual keys with model lists and budgets, which is what virtual keys are actually good for.

### Shrink what the internet can reach

Never expose `/ui`, `/key/*`, `/config/*`, `/mcp-rest/*` or `/prompts/*` publicly, and keep the proxy off the internet entirely if you can. Symantec adds the cloud basics: enforce IMDSv2 with a hop limit of one or block container access to the metadata address, restrict egress to the model providers you actually use, and block the gateway process from spawning shells.

### Hunt for what already happened

Look for unfamiliar high-budget virtual keys, tiny validation prompts like "CL_OK" in spend logs, PostgreSQL logs with injection patterns, requests for `litellm_config.yaml` or `/.git/config`, and unauthenticated POSTs to `/mcp-rest/test/connection`. Check the IOCs both reports list. If anything turns up, assume the provider keys are gone and revoke them upstream.

For a broader view of where gateways fit in an AI security program, see my [AI security hub](/ai-security).

## What to do this week

- Inventory every LiteLLM (and similar AI gateway) deployment, including the ones the ML team stood up without a ticket, and record the exact version.
- Upgrade to a fixed release from the December 18 advisories, or apply the lowercase Content-Type workaround at your reverse proxy until you can.
- Set a dedicated `LITELLM_SALT_KEY`, rotate the master key, and remove it from every application pod and shared secret store.
- Take admin, key, config and MCP routes off the public internet and enforce IMDSv2 on gateway hosts.
- Search spend logs for unknown high-budget keys and one-line validation prompts, and revoke any suspect provider keys at the provider, not just in the gateway.
