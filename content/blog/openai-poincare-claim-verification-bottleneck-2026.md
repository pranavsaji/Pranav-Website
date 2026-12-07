---
title: "OpenAI Says Its AI Disproved the 4D Poincaré Conjecture. The Real Story Is Who Checks It"
slug: "openai-poincare-claim-verification-bottleneck-2026"
date: "2026-12-07"
category: "AI"
excerpt: "OpenAI's claimed disproof of the smooth 4D Poincaré conjecture is unverified, and its own pull request says the Lean proof was not run before release. The lesson for anyone shipping AI output is that generation is now cheap and verification is the bottleneck: a formal check only proves what it states, and volume can outrun every reviewer you have."
tags: ["OpenAI", "AI Math", "Lean", "Formal Verification", "AI Research", "AI Governance", "Reasoning Models"]
readTime: "7 min read"
featured: false
---

On December 4, OpenAI posted six manuscripts claiming that an unreleased internal model has disproved the smooth four-dimensional Poincaré conjecture, one of the best known open problems in topology. Nobody has confirmed the result yet, and OpenAI's own pull request says the accompanying Lean proof was not run before it was merged, which makes this the clearest case so far of a problem every AI team now has: producing a confident result is cheap, and checking it is not.

I am not a topologist and I will not pretend to judge the mathematics. What I can judge is the release process, because it looks a lot like what happens when an AI system ships code, analysis or a security finding faster than anyone can review it. That part applies to you whether or not you care about four-spheres.

## What OpenAI actually released

The [release history in OpenAI's openai/math repository](https://github.com/openai/math/blob/main/history.md) lists the December 4 drop as "Family 381": six manuscripts under the heading "Exotic four-spheres and the smooth Poincaré conjecture", led by a paper titled *Exotic four-spheres detected by Khovanov homology*. The history says the papers offer two routes to exotic four-spheres (one through Khovanov homology, one through nonabelian monopoles) plus an accompanying Lean proof of a smooth four-manifold "homeomorphic but not diffeomorphic to the standard four-sphere". If that holds, the smooth 4D Poincaré conjecture is false. [MLQ's summary](https://mlq.ai/news/openai-posts-a-claimed-disproof-of-the-smooth-4d-poincare-conjecture/) puts the lead paper at 177 pages, signed only "OpenAI".

For context on why this would matter: topologists have had candidate counterexamples for decades, but as [Freedman, Gompf, Morrison and Walker wrote in 2009](https://arxiv.org/abs/0906.5177), for most of that time no invariant existed that could even tell those candidates apart from the standard sphere. The new papers claim that Khovanov homology, through skein lasagna modules, now does that job.

The repository is not a one-off. Its [README](https://github.com/openai/math/blob/main/README.md) says the model "was posed approximately 4,000 problems", that each result used on average "three hours of ChatGPT Pro thinking compute", and that the manuscripts "are best understood as a form of raw research data, rather than polished academic papers". The repository now catalogues 736 manuscripts in 376 families, and the README says about 42% of top-line results are formalized in Lean.

## Why the Lean proof does not settle it

Lean is a proof assistant: if a Lean proof compiles against a trusted statement, the logic is checked by machine. People hear "there is a Lean proof" and stop reading. Three details in OpenAI's own files should keep you reading.

### The proof was not run before merge

[Pull request #7](https://github.com/openai/math/pull/7), which added the six manuscripts and the formalization, was merged on December 5. Its verification section says, in plain words: "Lean and Comparator were not run as part of preparing this PR." The author checked the file inventory and simulated the merge. That may be fine, since someone may have compiled it elsewhere, but the public record does not show it, and MLQ reported that GitHub still showed no automated check runs on the merged commit as of December 6.

### The formal proof is not the paper's argument

OpenAI's [scope note for the formalization](https://github.com/openai/math/blob/main/lean/docs/381.md) says the formal proof "differs from the arguments in the accompanying papers". It uses a nonabelian monopole count to rule out a diffeomorphism to the standard sphere, and does not compute the Yamabe invariant. So even if the Lean file compiles, it certifies one route to the headline claim. It says nothing about whether the 177-page Khovanov argument, the one getting the press, is correct.

### A formal check proves exactly what it states

The theorem being targeted is a single statement in a [comparator file](https://github.com/openai/math/blob/main/lean/ComparatorChallenges/SmoothPoincare.lean), adapted from the Formal Conjectures project and Junyan Xu's formalization in Mathlib. If that statement faithfully captures the conjecture, a compiled proof is strong evidence. If it subtly does not, the proof can be perfect and the headline still wrong. Checking that the statement means what humans think it means is human work, and it is the slow part.

## The people who can check it are only getting started

Nature's report, as summarized by MLQ, quoted Paul Wedrich of the University of Hamburg, a co-author of the skein lasagna modules the lead paper relies on: "We've just started to look at the details." Stanford's Ciprian Manolescu said he was excited, partly because the paper builds on his work. Neither has said the proof is correct. The same report says Anthropic mathematician Levent Alpöge obtained similar results but chose not to post them, which nobody outside can yet compare.

OpenAI has also been wrong before in public, and handled it reasonably. The [release history](https://github.com/openai/math/blob/main/history.md) records that on October 7 it withdrew three manuscripts on the Hodge conjecture after a sign error invalidated a construction that dependent papers used, and revised 14 others. That is how corrections should work. It is also a reminder that a sign error survived into a public release.

Reviewer capacity is the binding constraint, and the reviewers have said so. In October, [TechCrunch reported](https://techcrunch.com/2026/10/27/frontier-ai-labs-say-their-models-refuted-the-exponential-time-hypothesis-what-does-that-mean/) that MIT's Ryan Williams had called OpenAI's early October proof release a "DDOS attack on mathematicians", before he went on to help organize a working group to examine OpenAI's claimed refutation of the Exponential Time Hypothesis. A model that can attempt 4,000 problems can produce more claims than any field has experts to read.

## What most coverage misses

Most of the coverage frames this as "did AI solve a famous problem?" That is the wrong question for anyone outside topology, and it will not be answered for weeks or months. The more useful observation is about how the output was released:

1. **Volume outran review.** Hundreds of manuscripts, each a few compute hours, against a fixed number of specialists.
2. **The machine check covered a different argument than the human-readable one.** Readers have to know that to interpret "formally verified" correctly.
3. **The check itself was not shown to have run at release time.** The artifact was trusted before its own test passed.

Swap "manuscripts" for "pull requests from a coding agent", "findings from an AI pentest tool" or "board analysis from a research agent" and you have the review problem most AI teams already face. I wrote about the same gap from the agent side in [The Long-Horizon Wall](/blog/long-horizon-wall-where-agent-roi-is-real-2026): agents look great on bounded tasks, and the cost moves to whoever has to check the output. If anything, mathematics is the best case, because it has Lean. Most business output has no equivalent of a proof checker at all.

## How to apply this to AI output in your own org

The math community is improvising a process in public. You can borrow the good parts now.

- **Separate the claim from the evidence.** Every AI-generated deliverable should state what was checked, by what, and what was not. OpenAI's scope note ("differs from the arguments in the accompanying papers") is a good model; most internal AI output carries no such note.
- **Make the checker run before the merge, not after.** Tests, type checks, policy checks and evals should gate the merge in CI. "Not run as part of preparing this PR" should be impossible for AI-generated changes in your repos.
- **Review the spec, not only the result.** Passing tests prove the code matches the tests. Someone has to confirm the tests, the eval set or the formal statement capture what you actually meant. Put your senior reviewers there.
- **Budget review capacity like compute.** If an agent can open 50 pull requests a day and your team can review 10, you do not have 50 pull requests a day. Throttle generation to review capacity, or the queue becomes the risk.
- **Keep a visible corrections log.** OpenAI's history file, with withdrawals and revisions, is something most enterprise AI programs lack. Track which AI outputs were later found wrong, and feed that back into where you require human sign-off.

If you are building out a broader AI program, my [AI hub](/ai) collects the related posts, and the open-source tooling I build is on [/projects](/projects).

## What to do this week

- Pick one workflow where AI output reaches production (code, reports, customer replies) and write down what is machine-checked, what is human-checked and what is checked by nobody.
- Turn on required status checks for every repository where a coding agent can open pull requests.
- Add a one-line "verification scope" field to AI-generated deliverables: what was verified, how, and what was out of scope.
- Measure your review throughput against agent output for one week, and cap agent volume to what reviewers can actually read.
- Start a simple log of AI outputs that were later corrected or withdrawn.
- Treat the Poincaré result as a claim, not a theorem, until topologists who specialize in this area say otherwise.
