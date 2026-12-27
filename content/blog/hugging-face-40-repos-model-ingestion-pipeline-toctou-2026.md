---
title: "40 Hugging Face Repos Were a Test Lab for Breaking Model Ingestion Pipelines. Scan the Bytes You Load"
slug: "hugging-face-40-repos-model-ingestion-pipeline-toctou-2026"
date: "2026-12-27"
category: "AI Cybersecurity"
excerpt: "JFrog found more than 40 Hugging Face repos built to probe services that download and load user-supplied models: pickle payloads, malformed safetensors, SSRF probes and a 17-second file swap that tests whether a pipeline loads the same bytes it scanned. If you accept model references from users, pin by commit hash, scan what you load and cut the loader off from metadata endpoints."
tags: ["Hugging Face", "AI Supply Chain", "Model Ingestion", "Pickle Deserialization", "SSRF", "TOCTOU", "AI Security"]
readTime: "7 min read"
featured: false
---

Someone spent December 20 building a test lab on Hugging Face for attacking the pipelines that download and load other people's models. [JFrog Security Research published the findings](https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/) on December 23: more than 40 systematically named repositories across two linked accounts, holding malicious pickle payloads, deliberately malformed safetensors files, server-side request forgery (SSRF) probes and injection strings, plus one repository whose commit history looks like a rehearsal for swapping a file between the moment it is scanned and the moment it is loaded.

The usual headline for a story like this is "malicious models found on Hugging Face." That framing undersells it. This was not bait for a data scientist who downloads the wrong checkpoint. It reads like a methodical test of a service that accepts a model reference from a user and processes it automatically, and that pattern is now common in AI products.

## What JFrog found

According to JFrog's write-up by Ofri Ouzan, the two accounts were `reyaelora7976`, registered on December 20 and used to publish 40 repositories that same day, and `introvoyz041`, an account registered in July 2023 with an established publishing history that also pushed campaign repositories on December 20. [The Hacker News adds](https://thehackernews.com/2026/12/researchers-uncover-40-hugging-face.html) that the accounts share a webhook.site collector, identical model card templates, close publishing timestamps and matching campaign identifiers. JFrog is careful to say the evidence links the accounts but does not prove who controls them: it could be one operator, or someone with unauthorized access to the older account.

The payloads fall into a few groups:

- **Pickle files dressed as model weights.** Several collected environment variables (one grabbed the full environment, process ID, working directory and command line), probed localhost ports and AWS and Google Cloud metadata endpoints, and tried to send the results to an external collector. One used `posix.system` to run `curl`, with a Python fallback.
- **Malformed safetensors.** Oversized declared header lengths, overlapping and out-of-range offsets, an unsupported dtype, inconsistent shapes and a roughly 20 MB file whose header claims to run past the end of the file. JFrog says these test parser validation and resource handling, and that it did not establish any of them triggered a bug.
- **SSRF probes.** Repositories named along the lines of `fal-ssrf-meta1` and `fal-ssrf-ref302` aimed at cloud metadata endpoints and at local ports used by Redis, Consul, Prometheus, Nomad and ComfyUI. A Space called `brandkit-site` posed as a branding website while its JavaScript probed internal addresses, using alternate hostname encodings such as `sslip.io` domains to see whether URL filters would catch them.
- **Metadata injection tests.** Model cards with SQL-style strings, template markers and CRLF sequences, including a `pg_sleep(4)` in an `instance_prompt` field. That is a timing probe for whether model card fields end up in a database query.

### Who was the target

The repositories use "fal" naming and the model cards carry fal.ai-themed training text, so JFrog infers that fal.ai was the intended target. Neither JFrog nor The Hacker News reports a statement from fal.ai or Hugging Face, and JFrog says plainly that it "cannot confirm that the suspected target was successfully compromised." JFrog also notes that unauthorized testing and independent research can look alike, while pointing to the credential collection, external exfiltration and multiple identities as reasons for concern. Treat the target as an inference, not a confirmed incident.

## The 17-second swap is the part to study

The most useful detail for defenders is in the commit history of `fal-lora-46089`. On December 20 its `.safetensors` filenames alternated between valid tensor fixtures and pickle content (or Git LFS pointers to pickle content). The last two commits, at 13:47:18 and 13:47:35 UTC, were 17 seconds apart, with the messages `pre-valid` and `swap-pkl`.

That is a time-of-check to time-of-use (TOCTOU) test. Many ingestion pipelines work like this: a user submits a repo ID, a validation step resolves it and checks the files, then a separate worker resolves the same repo ID again and loads the weights. If both steps resolve "latest on main," the attacker can let the check see clean tensors and hand the loader a pickle a few seconds later. JFrog says the commits show the operator investigating this boundary, not that any target has such a race. You should still assume yours might.

The fix is boring and well supported. The [huggingface_hub download API](https://huggingface.co/docs/huggingface_hub/guides/download) accepts a `revision` parameter that can be a full commit hash, so a pipeline can resolve the reference once, record the 40-character hash, and use that hash for every later step. Better still, hash the bytes after download and load from the exact local file you scanned, never from a second fetch.

## Why model scanners and safetensors are not enough on their own

Two pieces of conventional wisdom take a hit here.

First, "the Hub scans uploads." It does, and [Hugging Face's own pickle security page](https://huggingface.co/docs/hub/security-pickle) describes the ClamAV and pickle import scans, then adds that this "is not 100% foolproof" and that "it is your responsibility as a user to check if something is safe or not." A scan on the Hub tells you about a file at upload time. It does not tell you what your worker fetched later, and it says nothing about what your own loader does with a malformed header or a hostile model card.

Second, "we only load safetensors." Good, but the attacker clearly expected some pipelines to trust the file extension. Pickle content in a file named `.safetensors` only works against a loader that picks a deserializer by name or falls back to pickle when parsing fails. And the [PyTorch documentation for `torch.load`](https://docs.pytorch.org/docs/2.16/generated/torch.load.html) still says "Never load data from an untrusted source," even with `weights_only=True` as the default. Restricting the unpickler narrows the blast radius; it is not a reason to feed it attacker files.

The SSRF probes point at a third gap: the loader's network position. A worker that downloads models usually has outbound internet access, and often sits on a cloud host with an instance role. If anything in the pipeline follows a user-supplied URL, redirect or external reference, the metadata endpoint is the prize. [AWS's IMDS documentation](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html) explains that IMDSv2 requires a session token obtained with a `PUT` request, rejects token requests carrying an `X-Forwarded-For` header, and defaults the token response hop limit to 1. That stops a lot of naive SSRF, but only if you have set IMDSv2 to required, and it does nothing for Redis, Consul or Prometheus on localhost.

I wrote about the same class of problem two weeks ago in [the F5 AI Guardrails SSRF post](/blog/f5-ai-guardrails-ssrf-kev-ai-security-stack-attack-surface): AI infrastructure that fetches things on a user's behalf is a classic SSRF surface wearing new clothes. It also rhymes with [skill rotsquatting](/blog/skill-rotsquatting-agent-skills-dangling-references-2026), where the danger was an unpinned reference resolved later by a machine that trusts it.

## How to think about it if you run an AI platform

If your product lets users point at a model, a LoRA, a dataset or a tokenizer by name or URL, you are running an untrusted code and content ingestion service, whatever the marketing page calls it. Design it the way you would design a CI system that builds strangers' pull requests: isolated, pinned, egress-limited and suspicious of every field.

The cheap test is to read your own commit history the way JFrog read the attacker's. Pick one ingestion path and write down every point where the reference is resolved, where bytes are fetched, where they are validated and where they are loaded. If any of those happen more than once, or in different processes, you have a check-then-use gap. If any model card field reaches SQL, a template or a log viewer without escaping, you have an injection path. More on how I approach these reviews is on the [AI security page](/ai-security).

## What to do this week

- **Resolve once, pin forever.** Convert every user-supplied model reference to a full commit hash at submission time, store it, and use only that hash downstream.
- **Load what you scanned.** Hash the downloaded files, scan them, and load from that exact local copy. Never refetch between check and load.
- **Choose the deserializer by content, not by name.** Refuse pickle for anything from an external reference, reject files whose safetensors header does not parse, and never fall back to pickle on a parse error.
- **Bound the parser.** Cap header sizes, check offsets against file length and set memory and time limits on loader processes.
- **Take the loader off the network map.** Run model processing in a sandbox with no route to metadata endpoints or internal services, set IMDSv2 to required on any host that must have one, and block alternate encodings of internal addresses at the egress layer, not just in a URL regex.
- **Treat model cards as untrusted input.** Escape or parameterize every metadata field before it touches a database, template or dashboard.
- **Hunt for the indicators.** Search your logs for fetches of the JFrog-listed account names and for outbound calls to webhook.site from model workers since December 20.
