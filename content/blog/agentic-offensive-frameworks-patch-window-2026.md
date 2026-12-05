---
title: "13 Minutes to Three Servers: AI Attack Frameworks Just Broke Your Patch Window"
slug: "agentic-offensive-frameworks-patch-window-2026"
date: "2026-12-05"
category: "AI Cybersecurity"
excerpt: "AI attack frameworks have not invented new attacks. They make old ones fast and cheap: CISA says agentic offensive frameworks now show up in incidents across US government and critical infrastructure, Microsoft watched one spread to three servers in 13 minutes, and one operator hit payment processors for about $3 a target. What changes is how fast you have to fix ordinary weaknesses."
tags: ["AI Security", "Agentic Offensive Frameworks", "CISA", "Threat Intelligence", "Incident Response", "Vulnerability Management", "Secrets Management", "CISO"]
readTime: "7 min read"
featured: false
---

In the past week CISA, Microsoft and two threat intelligence firms each described real intrusions run with AI attack frameworks. What these intrusions show is that attackers now move at machine speed and the bugs they exploit are old ones. On November 30, CISA published [Defending Against Malicious Use of Agentic Offensive Frameworks](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks). The alert names ARTEX, Cairn, PentAGI, HexStrike and Cyber Strike AI. It says CISA has responded to "numerous" incidents involving these tools across federal civilian agencies, state and local governments, and critical infrastructure.

The other reports came within days of the alert. Microsoft documented an ISP breach where attackers went from first command to web shells on three peer servers in 13 minutes. SOCRadar traced a payment processor campaign that cost the operator about $3 per target. CloudSEK mapped a credential theft operation that reached infrastructure tied to more than 400 organizations. Read together, the pattern they share matters more than any single headline number.

## What happened this week

### The 13-minute ISP intrusion

Microsoft's [December 1 write-up](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/) covers an attack on an internet service provider that began with remote code execution in a custom PHP application on a Linux server. About seven minutes after the first recovered command, the operation was querying subscriber records. Within 13 minutes it had uploaded PHP shells to three peer servers. When direct outbound connections were blocked, it set up an internal relay instead. Microsoft says it rerouted "within minutes" of diagnosing the block. The console at the attacker's address was a CyberStrikeAI instance. According to [The Register](https://www.theregister.com/security/2026/12/02/it-only-took-13-minutes-for-miscreants-with-ai-agents-to-compromise-an-isps-servers/5314087), its owner ThreatBook pulled the open-source version in late November, citing abuse.

Microsoft also found seven other intrusions with similar task naming and shell command patterns. The victims were a government organization, a retailer, a telecommunications and payments provider, a national rail operator, a business school, a university and a shared hosting provider. It explicitly says these are not confirmed as one campaign.

### Payment processors for about $3 a target

SOCRadar found an exposed attacker server and [reconstructed the campaign](https://socradar.io/blog/ai-agents-compromised-payment-processors-737793-cards). Between November 17 and 25, the operator ran the autonomous pentesting agent Strix in 28 assessments against 26 affiliate and payment providers. For 20 of those runs, the operator typed one main prompt: "look for critical issues like rce,sql,lfi,etc in main domain and subdomains". The haul was 737,793 card numbers that passed structural validation, 184,965 of them with CVVs, plus 4,053,935 records from five organizations. SOCRadar puts the average cost at about $3 per target. It attributes the actual thefts to Cairn, another agentic framework, with medium confidence. One caveat: the cards were checked for format and expiry, not tested against payment networks.

### React2Keys: an old CVE, AI on the monetization side

CloudSEK's [React2Keys report](https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft) describes an operation that polled six Certificate Transparency logs every three minutes. Every newly issued TLS certificate became a scan target within minutes of deployment. The entry point was React2Shell (CVE-2025-55182), a React Server Components flaw that [BleepingComputer notes](https://www.bleepingcomputer.com/news/security/ai-powered-react2keys-campaign-steals-secrets-from-400-organizations/) has been exploited since its disclosure in December 2025. More than 50,000 credentials were stolen from over 19,000 victims. The AI piece is the newer part. Stolen keys were automatically validated against Anthropic, OpenAI, Gemini and Azure AI endpoints, and stolen Claude Code OAuth tokens were used to run inference billed to the victims.

## What most coverage gets wrong

Most headlines read these reports as "autonomous AI hackers are here." The primary sources are more careful, and the careful version is the useful one.

**The AI is not finding new kinds of bugs.** CISA says plainly that these frameworks "do not change the tactics, techniques, and procedures" or the vulnerabilities attackers target. SOCRadar's list of root causes reads like a 2010 pentest report: default signing keys, weak database passwords, live credentials in public repositories and SDK samples, SQL injection, and unauthenticated payment callbacks. React2Keys exploited a flaw that had been public for almost a year.

**Autonomy is overstated.** Microsoft assesses that AI "assisted portions of the operation" but says the evidence "does not establish complete autonomy or a continuous end-to-end command-and-control session." A human still picked targets and supervised. The AI removed the waiting time between steps.

**Coverage focuses on capability when the bigger shift is economics.** One prompt and about $3 a target means attackers no longer need to choose targets. Every exposed system you own is worth an attempt, because each attempt costs almost nothing. The question changes from "would anyone bother with us?" to "how many minutes does a weakness survive once it is exposed?"

I made the policy version of this argument in [The Government Just Called AI a Cyber Weapon](/blog/ai-cyber-weapon-executive-order-2026). This week's reports are the operational evidence.

## Why your patch window is the real casualty

Most vulnerability programs are still tuned to a human attacker's pace. Remediation SLAs are counted in days or weeks, secrets rotate on a calendar, and alerts often wait for the next business day. Those numbers assumed an attacker who sleeps, picks targets carefully, and takes hours to move from foothold to lateral movement.

The new pace looks like this. A CT log entry becomes a scan within minutes. A foothold reaches neighboring servers in 13 minutes. A blocked egress path gets rerouted within minutes. Microsoft notes that some of its own first alerts arrived after the operation had already started. If your detect, triage and contain loop is measured in hours, the attacker can finish before the first analyst opens the ticket.

Then there is the AI-specific twist in React2Keys. Your AI credentials are now loot in their own right. A leaked Anthropic or OpenAI key, or a coding agent OAuth token, gets validated and spent automatically. Your agent and model credentials belong in the same secrets program as your cloud keys (more on that on the [AI security hub](/ai-security)).

## What actually works against machine-speed attackers

The good news is that the defenses are familiar. They just have to run on shorter clocks.

### Shrink what is exposed, then shrink the clock

CISA's first recommendation is to limit internet-facing assets and patch the highest-risk vulnerabilities promptly. If you cannot patch, remove the asset or add compensating controls. Treat any new public certificate as the start of a timer, because attackers already do. Anything you deploy should be patched and hardened before its certificate is issued, not after.

### Make credentials worthless faster than they can be used

Default keys, passwords in config files and secrets in sample code drove the payment campaign. Use a secrets manager, prefer short-lived and workload-bound credentials, and keep AI provider keys and agent OAuth tokens in scope. After any compromise, Microsoft and CloudSEK both say the same thing: rotate everything on the host and check every `authorized_keys` file. Patching alone leaves the attacker's SSH key in place.

### Detect tempo, not signatures

Both CISA and Microsoft point at behavior. Look for bursts of distinct commands spawned by application runtimes like PHP or Next.js, retries of failed steps with small changes, credential file searches, and unexpected internal listeners or relays. A human operator works at human pace. An agent fires many varied commands in a short window and adjusts after every failure. That rhythm is itself a signal.

### Pre-authorize containment

CISA recommends designating people who can carry out preapproved, tested containment actions. Against a 13-minute spread, a change advisory board is too slow. Decide now who can isolate a host or revoke a token without a meeting, and rehearse it.

### Use deception, because agents are gullible

Microsoft recommends honeypots, decoy credentials and tarpits. This works especially well against agents, which will try every credential they find. A decoy key planted in a config file costs nothing and gives you a high-confidence alert.

## What to do this week

- Read the [CISA alert](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks) with your vulnerability management lead and write down your current time to patch for internet-facing criticals. If it is measured in weeks, that is your top risk.
- Confirm React Server Components and Next.js are patched for CVE-2025-55182 everywhere, then rotate secrets on any host that was exposed while unpatched and audit its `authorized_keys`.
- Inventory AI provider keys and coding agent tokens, move them into your secrets manager, and turn on usage alerts so a stolen key shows up as a billing spike you actually see.
- Scan public repositories, SDK samples and documentation for live credentials and default signing keys.
- Add one detection for bursts of shell commands spawned by web application runtimes, and seed at least one decoy credential on an internet-facing server.
- Name the people authorized to isolate hosts and revoke tokens without approval, and run a 30-minute tabletop exercise where the attacker reaches three servers in 13 minutes.

If you are building the detection side, the threat intelligence tooling in my [projects](/projects) is a reasonable starting point. The main lesson from this week is about speed, not exotic tools. The attacks are ordinary. Your remediation clock just has to move as fast as the attacker's.
