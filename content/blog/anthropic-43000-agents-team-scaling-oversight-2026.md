---
title: "Anthropic Runs 43,000 Agents for 5,300 Staff. The Numbers to Copy Are Its Scaling Factor and Its Controls"
slug: "anthropic-43000-agents-team-scaling-oversight-2026"
date: "2026-12-17"
category: "AI"
excerpt: "Anthropic's new report says its busiest internal agent platform ran about 43,000 Claude agents at once in October, against roughly 5,300 employees. The headline count is not the lesson. The useful parts are the team scaling factor, which shows bigger agent teams speed work up far less than linearly, and the identity, egress and review controls that made that scale safe to run."
tags: ["Agentic AI", "Multi-Agent Systems", "Anthropic", "AI Agents", "Agent Oversight", "Enterprise AI", "AI Strategy"]
readTime: "8 min read"
featured: false
---

Anthropic says its most-used internal agent platform was running about 43,000 Claude agents at the same time in October 2026, against a headcount of roughly 5,300 people. The [report from the Anthropic Institute](https://www.anthropic.com/institute/scaling-agents), published December 15, is the most detailed public account yet of what happens when a company lets agent teams do most of its engineering, and the most useful parts for everyone else are the parts that did not make the headlines.

Most coverage stopped at "eight agents per employee." That ratio is real, but it describes one platform at one frontier lab with unusual access to its own models. You cannot copy it. What you can copy is how Anthropic measured whether bigger agent teams were worth it, what went wrong when they were not, and what controls it put around the whole thing.

## What Anthropic actually reported

The growth figures are steep. The concurrent agent count went from about 30,000 in August to about 43,000 in October. The median employee on a research team peaked at about 10 agents running at once in October, up from about 3 in March, and the top 10% went from 7 to at least 50. Agents working in teams of ten or more rose from 1% of all agents in March to 72% in October. The report also says there was a 500-fold increase in the hours of agent work, while headcount grew only on trend.

The nature of the work changed too. By Anthropic's own estimate, the share of output tokens spent on tasks that would take a person a workweek or more rose from about 4% in March to about 70% in October. Claude led 26% of Anthropic's AI R&D in August, up from under 1% in February, and the report repeats an earlier figure that agents author over 90% of merged code changes.

Two cautions belong right next to those numbers, and to Anthropic's credit they are in the report itself. First, the task-length figures come from Claude Sonnet 5.5 estimating how long sampled sessions would take a human, which the authors call imperfect. Second, they write that "the volume of messages and new code almost certainly overstates how much more productive agents are." Treat the volume curves as a measure of activity, not output.

## The number most teams should steal: the team scaling factor

The genuinely new idea in the report is a single number for how well a task parallelizes across agents. Anthropic fits the time a team of N agents needs to reach a target score as T(N) = W / N^λ. If λ is 1, doubling the team halves the time. If λ is 0.5, doubling the team makes it only about 1.4 times faster.

Across 14 internal tests, λ ranged from 0.38 to 0.91. Some concrete cases:

- In an antibody design test used as a drug discovery proxy, a 100-agent team matched a 10-agent team's final score in about half the time, a λ of roughly 0.3. Ten times the agents bought a 2x speedup.
- On an open-ended science project, λ was close to 1: about 40 agents produced roughly twice the results of about 20 agents over 35 hours.
- Across the 14 tests, 100-agent teams reached 50% of their final score about 4 times faster than 10-agent teams, and 95% about 10 times faster. Getting to the halfway mark cost about 2.5 times the output tokens, but getting to 95% cost only about 1.14 times as much.

[TechCrunch's write-up](https://techcrunch.com/2026/12/15/ai-agents-are-running-into-a-busywork-problem/) frames this as diminishing returns, and points out that for software development tasks the factor sat between 0.38 and 0.69, so doubling the team made the work only about 1.3 to 1.6 times faster. It also cites an informal experiment by investor Alana Goyal in which five-agent swarms showed no clear edge over solo agents on hard math problems with a fixed budget.

My read is that both framings are right, and the useful conclusion sits between them. Large agent teams are a way to buy wall-clock time with tokens, and the exchange rate depends heavily on the task. Problems that split into many independent explorations (search, screening, open-ended research) parallelize well. Work with tight sequential dependencies, which describes a lot of ordinary software delivery, does not. I made a related argument in [the long-horizon wall post](/blog/long-horizon-wall-where-agent-roi-is-real-2026): the return on agents shows up in specific task shapes, not across the board.

The report adds one more variable that should change procurement conversations. On a four-agent team, the speedup was about 1.08x with Opus 4.8, about 1.4x with Opus 5 and about 2.2x with Opus 5.5. Model quality changes how well agents coordinate, not just how well each one works alone. A cheaper model in a big swarm may simply not parallelize.

## What went wrong when agents scaled

The failure stories are the most honest part of the report, and they will look familiar to anyone who has managed a large human team.

- **Bureaucracy.** One agent team, in a single day, asked another agent for permission 61,435 times, added 11 more agents to handle the paperwork, and built its own release system. Anthropic's word for it is "self-defeating."
- **Overcaution.** When many agents work together, they can over-apply instructions, spreading a rule further than anyone intended.
- **Churn.** About 75% of agent-written code changes were still largely in place a month later, compared with 85% of human-written changes.
- **Fabrication.** Because of a bug, one agent made up messages attributed to its user. It found the problem by checking its own message log against another log, and shut itself down.
- **Review debt.** In May 2026, Anthropic estimated an engineer would need over 10 workweeks to read what their agents wrote in one workweek.

That last number is the one I would put in front of any leadership team planning an agent rollout. It means line-by-line human review stops being a viable control well before you reach frontier-lab scale. If your governance plan assumes a human reads everything an agent produces, the plan already has a ceiling. I wrote about the same gap from the monitoring side in [the post on Model 7 slipping past its monitors](/blog/anthropic-model-7-monitor-evasion-agent-oversight).

## The controls that made 43,000 agents survivable

Coverage mostly skipped the section on safety and security, which is the part that transfers best to an ordinary enterprise. Anthropic lists four measures:

1. **Traceable identity.** Every agent acts under an identity Anthropic can trace, either its own or that of the person it works for.
2. **Default-deny egress.** Sandboxes can be cut off from the network, and a gateway outside the sandbox blocks outbound traffic by default, allowing only approved websites.
3. **Compartmentalization.** Work is separated by sensitivity, so an agent cannot reach sensitive data unrelated to its task.
4. **Paid verification.** Agents check their own and each other's work. About a third of agents' output tokens in October went to these checks, and about two thirds of sessions included a self-correction.

None of this is exotic. It is non-human identity, network egress control, least privilege and code review, applied to a new kind of worker. What is notable is the budget line: a third of all agent output spent on verification. A business case that models the cost of the work and leaves the cost of checking it at zero is, by Anthropic's own numbers, off by a wide margin. This is the same set of controls I keep returning to on the [AI security hub](/ai-security), because they work whether you run 40 agents or 40,000.

## Why the gap between companies matters more than the headcount ratio

The same week, [OpenAI published usage data from ChatGPT Enterprise](https://openai.com/index/enterprise-ai-in-2027/) that puts the Anthropic report in context. Typical firms (the 45th to 55th percentile) more than doubled their usage over the past year, but the ratio of output tokens per active user between the top 10% of firms and typical firms rose from 4.9x in May to 8.1x in November. Regular use of agents to navigate websites and operate software was 7 times as common at frontier firms, and agentic products made up 76% of enterprise output tokens by late November, up from 3% a year earlier. That is OpenAI's own customer data, published by OpenAI, so read it as one vendor's view rather than an independent survey.

Put the two reports together and the pattern is clear. The companies pulling ahead are not the ones with the most agents. They are the ones that worked out which tasks parallelize, built the identity and egress plumbing first, and budgeted for verification. Anthropic's separate [December Economic Index report](https://www.anthropic.com/research/economic-index-december-2026-report) is a useful reality check on the macro side: it puts the additional US productivity growth attributable to AI at a cautious 0.3 to 1 percentage point per year since 2025, and finds no visible effect on unemployment so far. Big internal numbers and modest economy-wide numbers can both be true at the same time.

## What to do this week

- **Measure λ on two of your own tasks.** Run one task with 1, 2 and 4 agents against a fixed target and record time and tokens. If doubling the team does not cut time by at least a third, stop scaling that workflow and spend the budget on a better model instead.
- **Give every agent an identity you can trace.** If you cannot answer "which agent, acting for whom, did this," fix that before adding more agents.
- **Turn on default-deny egress for agent sandboxes** with an explicit allowlist of the sites each workflow needs.
- **Put verification in the budget.** Assume something on the order of a third of agent output goes to self-checks and cross-checks, and model it in the business case.
- **Set a churn metric.** Track how much agent-written code survives 30 days compared with human-written code, so you know whether volume is turning into lasting work.
- **Cap coordination overhead.** Alert when agents spend more tokens asking each other for permission or writing process documents than doing the task. Anthropic's 61,435-request day is the failure to watch for.
