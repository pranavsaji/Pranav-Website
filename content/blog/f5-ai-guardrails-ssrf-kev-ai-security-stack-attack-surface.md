---
title: "F5 AI Guardrails Is Now in CISA's KEV Catalog. Your AI Security Stack Is Attack Surface Too"
slug: "f5-ai-guardrails-ssrf-kev-ai-security-stack-attack-surface"
date: "2026-12-12"
category: "AI Cybersecurity"
excerpt: "CISA added CVE-2026-144435, a server-side request forgery flaw in F5 AI Guardrails and F5 AI Red Team, to its Known Exploited Vulnerabilities catalog on December 9 after F5 said it had been exploited. The tools that sit between your users and your models are privileged, networked infrastructure, and they need the same hardening as an identity provider."
tags: ["F5 AI Guardrails", "CVE-2026-144435", "SSRF", "CISA KEV", "AI Security Tools", "LLM Guardrails", "AI Red Teaming", "AI Security"]
readTime: "7 min read"
featured: false
---

On December 9, CISA added CVE-2026-144435, a server-side request forgery (SSRF) flaw in F5 AI Guardrails and F5 AI Red Team, to its [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), with a federal remediation deadline of December 23. F5's own CVE description, [published in the NVD record](https://nvd.nist.gov/vuln/detail/CVE-2026-144435), says plainly: "We have learned that this vulnerability has been exploited."

The bug itself is narrow. What it says about how we deploy AI security tooling is not. A guardrail is a box that sees every prompt and every response, holds API keys for your model providers, and sits on a network path that can reach internal services. That is a Tier 0 asset, and it is easy to deploy it like a plugin.

## What happened with CVE-2026-144435

According to the NVD entry, an authenticated attacker with high-level administrative access to the AI Guardrails and Red Team web interface "may be able to send HTTP requests to services on the local network." Affected versions run from 10.102.0.7 up to, but not including, 10.160.5.1, which is the fixed release. F5 scored it 6.5 (Medium) under CVSS 3.1 and 8.5 (High) under CVSS 4.0.

Two conditions have to hold. CISA's catalog entry spells them out: the non-default setting `CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL` must be enabled, and the attacker needs high-level admin access. [Help Net Security's summary of F5's advisory](https://www.helpnetsecurity.com/2026/12/10/fortinet-f5-palo-alto-attacks-confirmed/) quotes F5 saying there is no viable mitigation that keeps user access intact: "The only mitigation is to remove access for users who are not completely trusted."

The [Canadian Centre for Cyber Security advisory AV26-1249](https://cyber.gc.ca/en/alerts-advisories/f5-security-advisory-av26-1249) confirms F5 reported exploitation of both this flaw and CVE-2026-145717, a separate unauthenticated code execution bug in BIG-IP APM disclosed in the same batch. F5 has not published who was attacked, how, or how many systems were hit. There is no public evidence linking the two campaigns, and I would not assume one.

One honest note on sourcing: F5's advisory page (K000163962) did not load for me, so the technical details above come from the NVD record, CISA's catalog and the two advisories linked. They agree with each other.

## Why a "Medium" admin-only SSRF belongs at the top of your queue

The instinct with a 6.5 that requires admin access is to schedule it for next month. That reading misses three things.

### The admin precondition is weaker than it looks

"Requires high privileges" assumes your admin sessions are safe. Admin consoles for AI tooling are often stood up quickly by a platform or ML team, sometimes outside the identity provider, sometimes with shared accounts. F5's own framing makes the point: this attack "is conducted by legitimate, authenticated users," so the product cannot tell a stolen session from a real operator. Infostealers harvest exactly those sessions. Microsoft documented one this week: a [ClickFix campaign that drops the OpenCode coding agent](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/) with permissions set to allow and auto-approval on, then has it zip and upload Chrome and Edge cookie databases. Cookies like those are how an "admin only" bug becomes an internet-reachable one.

### Guardrails sit in a privileged network position

SSRF is only as dangerous as what the server can reach. A guardrail or red-team platform typically talks to model provider APIs, internal LLM gateways, vector stores, logging pipelines, and in cloud deployments, often the instance metadata service. The [Cloud Security Alliance's research note on this CVE](https://labs.cloudsecurityalliance.org/research/csa-research-note-f5-ai-guardrails-ssrf-exploitation-2026121/) recommends hunting for outbound traffic from guardrail hosts to RFC 1918 ranges and to 169.254.169.254, and rotating cloud role credentials, model API keys and connector secrets wherever the setting was enabled and admin activity looks unusual. That is the right instinct. A box that inspects every prompt is also a box whose credentials unlock your whole AI stack.

### Red-team tooling is designed to reach things

The "private URL" setting exists for a reason: teams want their red-team workflows to hit internal model endpoints that are not on the public internet. That is a legitimate need. But it means the feature that makes the product useful is also the feature that turns an admin compromise into internal network access. Whenever a security tool needs broad reach to do its job, the reach itself is the risk, and it should live on a segmented instance rather than the production guardrail in front of your users.

## What most coverage gets wrong

Most write-ups file this under "patch your F5 boxes" alongside the BIG-IP and Fortinet bugs from the same week. That is correct and incomplete.

The bigger shift is that AI security products are now a target class in their own right. In my view, many companies bought guardrails, prompt firewalls, AI gateways and automated red-teaming platforms quickly, because boards wanted an answer to "what are we doing about AI risk." Those products were often deployed by AI teams rather than the security infrastructure team, and they were rarely put through the same review as a VPN concentrator or an identity provider. Attackers have noticed that the box in the middle sees everything and is trusted by everything.

I have argued before that a single guardrail is never the control that saves you, and that the real defense for agents is breaking the [lethal trifecta](/blog/lethal-trifecta-ai-agents) of private data, untrusted input and an exfiltration path in the harness itself. This CVE adds the other half: the guardrail is also part of the trifecta. It holds private data (every prompt), it processes untrusted input (every prompt), and with SSRF it has a path out. Defense in depth means assuming any one layer, including the security layer, can be turned against you. It is the same principle behind the MCP security work on [my projects page](/projects), and the core of how I approach [AI security](/ai-security) at Symosis.

There is also a patch speed question. Earlier this month I wrote about [agentic offensive frameworks shrinking the patch window](/blog/agentic-offensive-frameworks-patch-window-2026). A KEV listing on disclosure day means someone was already using this before most customers knew it existed. Waiting for the December 23 federal deadline is waiting too long.

## How to check whether you are exposed

If you run F5 AI Guardrails or F5 AI Red Team, the triage is short:

1. **Find every instance and its version.** Anything from 10.102.0.7 below 10.160.5.1 is affected per the NVD record. Include lab and red-team instances, not just production.
2. **Check the setting.** Look for `CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL` set to True. If it is False everywhere and has always been, the documented exploit path does not apply, but upgrade anyway.
3. **Review admin access.** List every account with high-level admin rights, remove anyone not fully trusted (F5's only stated mitigation), and confirm console login goes through your identity provider with phishing-resistant MFA.
4. **Look for the outbound traffic.** Pull proxy and flow logs from guardrail hosts for requests to internal ranges and the metadata endpoint since you deployed the product.

If you run a different vendor's guardrail or AI gateway, this CVE is still a useful audit prompt. Ask the same questions: what can it reach, who can administer it, which settings weaken isolation, and are its secrets scoped to the minimum.

## What to do this week

- **Upgrade F5 AI Guardrails and AI Red Team to 10.160.5.1** now, not on the December 23 deadline.
- **Disable `CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL`** on any instance that does not strictly need it, and move internal red-team workflows to a segmented instance.
- **Reclassify AI guardrails, AI gateways and red-team platforms as Tier 0** in your asset inventory, with privileged access management, SIEM logging of admin events and the same patch SLA as your identity provider.
- **Put egress allowlists on guardrail hosts** so they can reach only the model APIs and services they need, and enforce metadata protections such as IMDSv2 in the cloud.
- **Rotate secrets** (model API keys, connector tokens, cloud role credentials) on any instance where the setting was on and admin activity cannot be explained.
- **Govern agent runtimes on endpoints.** Following Microsoft's ClickFix report, alert on coding agents launched with auto-approval from unusual paths, since that is now a known way to steal the sessions that admin-only bugs depend on.
- **Ask your AI security vendors** which settings weaken isolation, whether they are off by default, and how quickly they disclose exploitation.
