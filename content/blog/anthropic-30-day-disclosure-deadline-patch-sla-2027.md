---
title: "Anthropic's 30-Day Disclosure Clock Started January 1. Your 90-Day Patch SLA Is Now Longer Than the Secret"
slug: "anthropic-30-day-disclosure-deadline-patch-sla-2027"
date: "2027-01-02"
category: "AI Cybersecurity"
excerpt: "Since January 1, 2027, Anthropic publishes high and critical bugs its models find 30 days after telling the vendor, down from 90, and 45 days for everything else. Any team whose patch SLA for high-severity dependencies is longer than 30 days now has a window where the bug is public and unpatched. Shorten the SLA for the packages you actually ship, and fix triage before volume arrives."
tags: ["Vulnerability Disclosure", "Anthropic", "Patch Management", "Open Source Security", "AI Vulnerability Discovery", "OSS Scanner", "AI Security"]
readTime: "7 min read"
featured: false
---

As of January 1, 2027, when Anthropic reports a high or critical vulnerability to a vendor or open-source maintainer, the details go public after 30 days instead of 90. Everything below high severity now gets 45 days, and if the company's models found a bug in a library you depend on, your patch SLA is probably longer than the new secrecy window.

Anthropic announced the change in a [November 16 post from its Frontier Red Team](https://www.anthropic.com/research/coordinated-vulnerability-disclosure-timelines), and it applies to reports made on or after January 1. Most of the coverage at the time treated it as an inside-baseball policy tweak for maintainers. I think it matters more to the people downstream of those maintainers: the security teams who consume open source and still run 60 or 90 day remediation targets for "high" findings.

## What changed in Anthropic's disclosure policy

The post lists four changes to Anthropic's coordinated vulnerability disclosure (CVD) timelines:

- **High and critical issues:** disclosure after 30 days, down from 90.
- **All other issues:** disclosure after 45 days, down from 90.
- **Silent maintainers:** if a maintainer does not respond, Anthropic escalates to an external coordinator after 15 days instead of 30.
- **Full technical details:** published 30 days after a patch, down from 45.

Two things did not change. The seven-day window for any bug under active exploitation stays as it was. And reports already in flight on January 1 keep their old deadlines. Anthropic also says it will agree longer timelines for hard-to-deploy software such as critical infrastructure, and for flaws that need a specification or RFC change.

The stated reason is the part worth reading twice. Anthropic argues that the 90-day norm assumed fixes move at human speed and that independent rediscovery of the same bug is unlikely, and that neither assumption holds anymore. In its words, "We are seeing a higher rate of vulnerability rediscovery as these capabilities increase." Put plainly: if Claude can find a bug, so can someone else's model, so keeping it secret for three months protects attackers as much as defenders.

## Why a shorter disclosure window matters to your patch SLA

Here is the arithmetic worth doing. Suppose your policy gives critical findings 30 days and high findings 60 or 90. Those clocks usually start when your scanner flags the issue, which is after the advisory is published, which is after the upstream maintainer ships a fix.

Under the old 90-day norm there was usually slack in that chain. Under a 30-day norm, the upstream maintainer has a month to ship, and then the details are out whether or not your team has pulled the new version. With a 60-day high-severity SLA, you have accepted a month or more where a described, reproducible bug sits in production. That was always true for some bugs. What is new is the volume.

Anthropic's [December 22 OSS Scanner update](https://www.anthropic.com/research/oss-scanner-dec-2026) gives a sense of scale. By December 15 the scanner had sent 85,077 reports to 594 enrolled projects. Maintainers had patched 21,337 of them, about 25%. Of the 12,253 reports rated high or critical, 4,378 (36%) were patched. The company's separate [CVD dashboard](https://red.anthropic.com/2026/cvd/), in a snapshot dated December 5, lists 5,279 vulnerabilities reported across 718 projects, with 1,424 patched upstream and 910 advisories assigned (311 CVEs and 599 GitHub Security Advisories).

The good news in those numbers is speed once a fix happens: Anthropic reports a median time to fix of 4.7 days for high and critical issues. The uncomfortable number is the remainder. Most reported issues had not been patched at the time of each snapshot, and the disclosure clock does not care.

## What most coverage misses

### The new deadlines do not cover raw OSS Scanner output

This is the detail I almost skipped past. The policy post says the update "will not apply to AI-discovered findings that have not received human review, such as those from OSS Scanner." So the 85,077 figure is not 85,077 bugs that will go public in 30 days. The shorter clock applies to findings that a human has reviewed and reported through Anthropic's CVD program. That is a smaller, higher-quality set, which is exactly why it is dangerous to ignore.

### Triage, not discovery, is the bottleneck

[VulnCheck's November 9 analysis](https://www.vulncheck.com/blog/anthropic-glasswing-november-update) is the skeptical counterweight, and it should be read alongside Anthropic's own figures. VulnCheck tracked 442 CVEs attributed to Anthropic in seven months, about 0.5% of all CVEs published in 2026, with only two of them in its known-exploited list. It also reported that of 34 curl reports published at that point, 19 were marked "not a vulnerability." Its conclusion: "the triage bottleneck didn't go away. It moved to the maintainers."

Anthropic's December data tells a more positive story on quality: expert reviewers found that 99 of 100 sampled high and critical findings met its disclosure bar, and maintainer feedback across about 1,600 advisories flagged 3.5% as not bugs. Anthropic is candid that the most common complaint was severity ratings set higher than a project's threat model supported. VulnCheck sells vulnerability intelligence and Anthropic sells the models, so neither is a neutral party. Both, though, point to the same operational fact: someone has to read and judge each report, and a 30-day clock leaves less room for that.

### Rediscovery is the real threat model

The 30-day change is a public admission from a frontier lab that AI-assisted bug finding is now common enough for independent rediscovery to be a planning assumption. I wrote about what that looks like in practice in the [PaperCut AI-generated zero-days post](/blog/papercut-ai-generated-zero-days-holiday-patch-window-2026), where the gap between warning and patch was four days. If attackers are running the same class of model against the same popular libraries, the honest way to think about any unpatched high-severity bug is that someone else may already know about it.

## How to adjust your vulnerability management for 30-day disclosure

None of this needs new tooling. It needs a few policy decisions that most teams have been postponing.

**Split your SLA by exposure, not only by severity.** A 30-day target for every high finding across every internal tool is not realistic for most organizations. A 14 to 30 day target for high and critical findings in internet-facing services and the dependencies they load is realistic, and it is where a disclosed bug turns into an incident.

**Start the clock at upstream release, not at your scanner.** If you only learn about a fix when your SCA tool catches up, you have lost days. Watch the GitHub Security Advisories and release feeds for the 20 or 30 packages that matter most to you.

**If you maintain open source, decide how you want to receive reports.** Anthropic's December update says projects on GitHub can now opt in to get each finding as an individual private security advisory, with severity cutoffs and custom guidelines set in a `project.yaml` file. Agreeing on a pace and a severity threshold up front beats receiving a batch of reports you cannot triage within 30 days.

**Track AI-found CVEs as their own class.** Tag advisories credited to AI-assisted discovery programs. After a quarter you will know whether they fix faster or slower than your baseline, and whether your team is spending triage time on low-impact findings.

This is the part of [AI security](/ai-security) that looks least like AI and most like classic vulnerability management. The models changed the supply of bugs. The response is still patching, inventory and clear ownership, just on a faster cycle.

## What to do this week

- Pull your current remediation SLA for high and critical findings and compare it with 30 days. If it is longer, write down the gap and who accepted it.
- List the open-source packages in your internet-facing services and check which ones appear on [Anthropic's CVD dashboard](https://red.anthropic.com/2026/cvd/).
- Subscribe an on-call channel to GitHub Security Advisories for your top 20 dependencies, so the clock starts at upstream release.
- If you maintain a project enrolled in OSS Scanner, set a severity cutoff and a report channel before the next batch arrives.
- Add a "rediscovery assumed" note to your risk acceptance template: any high-severity bug left unpatched past disclosure should be treated as known to attackers.
