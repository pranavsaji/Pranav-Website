---
title: "PaperCut's AI-Generated Zero-Days: Four Days Between the Warning and the Patch, Over Christmas"
slug: "papercut-ai-generated-zero-days-holiday-patch-window-2026"
date: "2026-12-25"
category: "AI Cybersecurity"
excerpt: "PaperCut says AI-generated, multi-step exploit chains are being used right now against internet-facing NG/MF print servers, and the fix does not ship until December 28 at 23:00 UTC. Until then the only defense is taking the server off the internet and hunting for signs of compromise. Version 24 and earlier will never get a patch."
tags: ["PaperCut", "Zero-Day", "AI-Generated Exploits", "Patch Management", "Vulnerability Management", "Incident Response", "Anthropic", "CISO"]
readTime: "7 min read"
featured: false
---

On December 24, PaperCut told every NG/MF customer that "complex AI generated multi-step attacks are currently being developed and used against PaperCut NG/MF," and that a fix will not arrive until 23:00 UTC on Monday, December 28. That leaves defenders about four days, over Christmas, with a known actively exploited zero-day in a server that often sits next to Active Directory and no patch to install.

The [advance notice on PaperCut's site](https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/) says the company received confidential briefings from security intelligence groups and Anthropic's security research lab. It says Anthropic's researchers spotted the activity through their own detection, then used Claude to identify and reproduce potential exploits in a lab before reporting them under coordinated disclosure. [The Hacker News](https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html) reports that PaperCut has not named the attackers, published CVE identifiers, described the chain, or said how many servers were hit. Anthropic's role here comes from PaperCut's account; I have not seen a separate write-up from Anthropic.

## What PaperCut has disclosed so far

The facts in the notice are short and specific:

- **Affected:** PaperCut NG and MF. Hive, Pocket, Mobility Print and Print Deploy are not affected.
- **Fixed versions:** 26.0.8 and 25.0.15, released to all customers at the same time on December 29 at 10:00 AM AEDT (December 28, 23:00 UTC). There is no early access. CVEs will be published in the security bulletin that comes with the release.
- **Not enough:** Customers who upgrade to 26.0.7 or 25.0.14 now will need to upgrade again.
- **No patch at all:** "It is not technically feasible to backport the fixes to version 24 or earlier." Those customers need to move to version 26 first.
- **Interim mitigation:** Block inbound internet access to the server, including paths through port forwarding, reverse proxies and load balancers, and use a VPN for remote access.

PaperCut also says plainly why it is giving notice before the code is ready: "The industry is finding that within 24 to 48 hours automated bots are reverse engineering and weaponizing fixes." It adds that the attack may have been timed for low holiday staffing.

## Why this is an AI security story and not just another print server bug

PaperCut has been here before, and the last round is the best guide to what happens next. In September, GreyNoise published [a detailed report on an AI-orchestrated campaign](https://www.greynoise.io/blog/ai-orchestrated-campaign-against-papercut-ng-mf) against PaperCut NG/MF using CVE-2026-81578 (an authentication bypass) and CVE-2026-82078 (an unsafe reflection RCE). The operator ran hundreds of agents on OpenAI's Codex harness paired with a DeepSeek model, alongside standard offensive tools. GreyNoise counted at least 440 compromised instances belonging to 395 identified organizations in 48 countries.

The speed numbers are what matter for this week. GreyNoise says the operator went from an empty workspace to RCE on a real victim in just under four hours. Once the campaign launched, at least 11 organizations were accessed within 26 seconds. Domain admin took as little as five minutes after initial access, and one US high school went from first foothold to domain admin in seven. [The Hacker News coverage of that campaign](https://thehackernews.com/2026/09/papercut-attacker-uses-hundreds-of-ai.html) notes Blackpoint's view that the main effect of AI was cutting the human effort needed, not inventing a new technique.

It is not known whether the December activity is linked to the September actor, and The Hacker News says so. But the pattern carries over regardless. A print management server is domain-joined, trusted by every workstation, and frequently reachable from the internet so that remote staff can release print jobs. In September, that was enough to turn a web bug into domain admin within minutes at a dozen organizations. I covered the wider pattern of AI frameworks shrinking the time between exposure and compromise in [13 Minutes to Three Servers](/blog/agentic-offensive-frameworks-patch-window-2026). PaperCut is the same story with one step removed: this time there is no patch to race against.

## What most coverage gets wrong

**The headline risk is not "AI wrote an exploit."** Both sides now use models for this. PaperCut's own account says the defender side reproduced the chains with Claude. The new risk is the shape of the timeline. When a vendor believes patch diffing takes 24 to 48 hours, the fix itself starts the exploitation clock for everyone who has not upgraded, and the advance notice tells every attacker which product to look at. Expect broad, automated exploitation of whatever is still exposed on December 29 and 30.

**"Patch on Monday" is not a plan.** The notice is explicit that the release goes to everyone at once and that intermediate versions do not help. A team that waits for the release, then schedules a change window for the new year, is giving bots the 24 to 48 hours PaperCut warns about, plus a weekend.

**Version 24 is now a decommissioning problem.** For customers on 24 or earlier, this is no longer patch management. It is an unsupported, internet-reachable application with a known exploited flaw. If the jump to 26 cannot happen this week, the server must stay unreachable from the internet until it does.

**Compromise may already have happened.** PaperCut describes "targeted exploitation" that is ongoing. Closing the firewall today protects you from tomorrow's attackers, not from the ones who got in last week. That is why the notice includes indicators of compromise and a wipe-and-rebuild procedure.

## How to check whether your PaperCut server is exposed or compromised

Start with exposure, because it is the one thing you control before Monday. PaperCut asks customers to check firewall rules, port forwarding, reverse proxies and load balancers, not just whether the server has a public IP. Test from outside your network, and remember that a reverse proxy publishing the PaperCut web interface counts as exposure.

Then hunt, using PaperCut's own indicator list:

- Unrecognized PaperCut admin or user accounts, including accounts that were created and then deleted
- Admin rights changes, scan actions, Site Servers or configuration changes nobody on your team made
- Unknown plugin files in `[install dir]/server/lib-ext/`
- A `server.log` that is missing, truncated or edited
- Unexplained service restarts
- Outbound connections from the Application Server to unfamiliar addresses
- EDR, SIEM, WAF or IDS alerts involving the Application Server

Given the September campaign, extend the hunt beyond the box. Check Active Directory for new privileged accounts, group membership changes and unusual authentication from the PaperCut server's service account. GreyNoise's timeline shows that by the time someone notices the print server, the attacker may already be on a domain controller.

If you find anything, PaperCut recommends securing current backups, wiping and rebuilding the Application Server, and restoring from a clean backup taken before the suspicious activity. Treat it as an incident, not a patch ticket: rotate the credentials the server held, including any AD service account and database credentials.

## The wider lesson for AI security programs

This is a case where AI was used for both the attack and the detection, and the vendor still needed four days to ship. Faster discovery on both sides does not make the slowest step, building, testing and releasing a fix, any faster. For security teams, the variable you control is exposure: which systems are reachable from the internet, and how fast you can make them unreachable when a notice like this lands at 4 PM on Christmas Eve in Australia. If you are building out that capability, my [AI security work](/ai-security) covers how I think about attack surface for AI-era threats.

## What to do this week

1. **Today:** Confirm whether any PaperCut NG/MF Application Server is reachable from the internet, directly or through a proxy or load balancer. If it is, block inbound access and move remote users to VPN.
2. **Today:** Hunt for PaperCut's indicators of compromise and for new privileged AD accounts or unusual activity from the PaperCut service account.
3. **Before December 28:** Line up an emergency change for 26.0.8 or 25.0.15, with someone on call when the release lands at 23:00 UTC. Do not upgrade to 26.0.7 or 25.0.14 and call it done.
4. **If you run version 24 or earlier:** Plan the upgrade to 26, and keep the server off the internet until it is done.
5. **After patching:** Read the security bulletin for the CVEs, re-run the compromise checks, and keep the server behind a VPN permanently unless there is a strong business case for exposure.
6. **Next quarter:** Inventory every internet-facing "back office" application (print, badge, HVAC, file transfer) with the same question: if the vendor announced an unpatched exploited zero-day tonight, how fast could we take it offline?
