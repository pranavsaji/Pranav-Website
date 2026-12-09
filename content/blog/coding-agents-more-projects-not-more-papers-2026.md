---
title: "Free Claude Code Made Researchers Start 14% More Projects. It Did Not Make Them Finish More"
slug: "coding-agents-more-projects-not-more-papers-2026"
date: "2026-12-09"
category: "AI"
excerpt: "In a randomized trial of 960 social scientists, two months of free Claude Code led to 14% more research projects started but no significant rise in papers finished or in quality after six months. Paired with Meta's Mini-Frontier-Lab, where the best agent hit the bar in 2 of 58 runs, the lesson for AI leaders is that agents speed up the step you measure, not the step that limits you."
tags: ["AI Agents", "Claude Code", "AI Productivity", "Randomized Controlled Trial", "Mini-Frontier-Lab", "AI Strategy", "Enterprise AI"]
readTime: "7 min read"
featured: false
---

Anthropic published a randomized controlled trial on December 7 showing that giving researchers free access to Claude Code made them start 14% more empirical projects, but did not produce a statistically significant increase in papers finished or in paper quality after six months. That is the most honest productivity number any AI lab has put out this year, and it should change how you measure your own agent rollout.

The same weekend, Meta FAIR released a benchmark in which the best coding agent reached its target on 2 of 58 attempts at real LLM training work. Read together, the two results say the same thing from opposite ends: agents are now very good at the part of the job that used to feel slow, and that part was rarely what was holding the work back.

## What the Anthropic study actually measured

The paper is [Can coding agents accelerate social science?](https://www.anthropic.com/research/social-science-rct) by Thomas Lyttelton, Maxim Massenkoff and Nathan Wilmers, with a [full working paper PDF](https://www.anthropic.com/research/working-papers/2026-03/coding-agents-in-the-social-sciences.pdf). The design is what makes it worth reading.

- 1,208 research-active quantitative social scientists in the US and Canada qualified. 248 were already using coding agents and were followed separately as "early adopters".
- The remaining 960 were randomized: 400 got two months of a free Claude Max account (which includes Claude Code), and 560 got nothing.
- The study launched in March 2026, with surveys at baseline, three months and six months. Outcomes and model specifications were preregistered. Six-month response rates were 82% for the treated group and 79% for controls.

The headline results at six months:

- **Projects started:** treated researchers started 14% more empirical projects.
- **Papers out:** submitted or posted papers rose 4%, with a 95% confidence interval that crosses zero. In plain terms, no detectable effect.
- **Quality:** an LLM grader scored paper quality at +0.02 standard deviations and effort at +0.05, both indistinguishable from zero.

Early adopters looked very different: 24% more projects, 27% more papers, and quality up 0.28 standard deviations. The authors are careful here. Those researchers chose to adopt early, and the authors attribute the gap to positive selection even after controlling for baseline productivity. Only the randomized comparison tells you what the tool itself did.

### Where the agents were and were not used

Treated researchers leaned on the agent for exactly the tasks you would expect: data cleaning (34% versus 25% of controls), analysis and coding (42% versus 35%), robustness checks (39% versus 28%) and revising. There was no meaningful difference for ideation, literature review or research design.

Then the researchers were asked what actually constrained them. About 60% named finding and accessing data. Writing was also common. Ideas were the least common constraint, at about 15%. And treated researchers did not increase their AI use on those bottlenecks. The authors' own summary is that "data availability and writing, rather than coding and data management, were the key barriers."

That sentence is the whole post. The agent made the fast part faster. The slow part stayed slow.

## Why the adoption curve matters more than the output curve

The usage numbers in the study are the part I would show a CFO. Among treated researchers, regular coding agent use went from near zero to 65% in April and 80% in late May. After the free credits ended, it fell to about 30% in July and recovered to 46% by October. Controls reached 27% by October on their own. After the free period, 31% of treated researchers paid for Claude Max, compared with 14% of controls.

So a free trial roughly doubled paid conversion, which is good news for Anthropic. But it also shows that most people who used an agent heavily when it was free stopped when it was not, even though they were sophisticated users who had seen it work. If your company is about to judge an agent pilot by seat activation in the first eight weeks, this curve is a warning. Activation is not retention, and retention is not output.

The authors list their own caveats, and they are real: six months may be too short for accelerated projects to turn into submissions, an LLM grader cannot capture every dimension of quality, and the results may not generalize beyond quantitative social science. I would not read this as "agents do not help". I would read it as "agents did not help with the binding constraint in this workflow, within six months".

## Meta's Mini-Frontier-Lab shows the other end of the problem

Meta FAIR's [Mini-Frontier-Lab repository](https://github.com/facebookresearch/Mini-Frontier-Lab) asks a blunter question: "Can agents automate AI research and train language models from scratch?" It has 29 tasks across pretraining, mid-training and SFT, reinforcement learning, agents, and alignment and serving. Each runs on eight H100 or H200 GPUs with time limits between 3 and 14 hours. A run is scored against a "Frontier level", which the README defines as what the task's reference solution scores.

The repository README itself does not print a results table. The figures below come from [AI Weekly's write-up of the release](https://aiweekly.co/alerts/metas-mini-frontier-lab-top-coding-agent-clears-just-34), so treat them as reported rather than independently verified:

- Eight agent setups each ran all 29 tasks twice, 58 trials per agent.
- Fable 5.2 running in Claude Code had the highest Frontier rate: 3.4%, or 2 of 58 trials reaching the reference bar.
- GPT-6.2 Astra in Codex closed the most ground on average (a 43.7% Frontier score) but reached the bar only once.
- In a separate end-to-end harness, seven agents got 54 hours to take a model from random weights to a chat assistant. Five produced working models between 970M and 2.14B parameters, and those models solved none of 2,055 terminal tasks.

Notice the shape. Agents close a large share of the gap on almost every task, and then stall before the finish line. That is the same pattern as the social scientists: lots of motion, much less completion. I wrote about the underlying cause in [the long-horizon wall](/blog/long-horizon-wall-where-agent-roi-is-real-2026): success rates fall sharply once a task needs hours of coherent work, and the last stretch is where the judgement lives.

## What most coverage gets wrong

Most write-ups will frame the Anthropic study as "AI does not boost research output" and the Meta benchmark as "agents fail at AI research". Both framings miss the useful part.

First, the null result is about a bottleneck, not about capability. The researchers did not become less productive. They started more work and ran more robustness checks. The pipeline simply had a constraint (data access, writing) that coding speed does not touch. Every company has an equivalent: legal review, data access approvals, procurement, a single senior reviewer. Speeding up the step before that constraint just grows the queue in front of it.

Second, a 14% rise in projects started is not free. More started work with flat finished work means more work in progress, more half-done analyses and more things for someone to review. I made a similar point about [verification becoming the bottleneck](/blog/openai-poincare-claim-verification-bottleneck-2026) when OpenAI's math results outran anyone's ability to check them. Cheap generation moves the cost downstream; it does not remove it.

Third, the early adopter numbers are the ones vendors will quote, and they are the ones you should trust least. A 27% output gain among self-selected enthusiasts tells you about the enthusiasts. The randomized arm tells you about the rest of your organization.

## What to do this week

- **Name your binding constraint before you buy seats.** Ask the team the same question the study asked: what actually slows you down? If the answer is data access or approvals, an agent will not fix it, and your money is better spent there first.
- **Measure finished work, not started work.** Track items shipped, merged, published or closed, not tasks begun or prompts sent. The Anthropic study would have looked like a win on activity metrics alone.
- **Run a real control group.** Even a small randomized split, like 400 versus 560 here, beats comparing your keenest early adopters to everyone else. Selection will flatter any pilot.
- **Plan for the post-trial drop.** Expect usage to fall when free access or launch enthusiasm ends, and judge the rollout on month four, not week four.
- **Watch work in progress.** If agents raise starts without raising completions, your review and approval stages need capacity, not more generation. Put an owner on that queue.
- **Scope agents to the steps they finish.** Use them where they close the loop on their own (cleaning, refactoring, robustness checks) and keep a human on the last mile of long, open-ended jobs. More on how I think about this is on the [AI hub](/ai).
