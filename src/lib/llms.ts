import { getAllPosts } from "@/lib/blog";
import { projects, channel } from "@/lib/data";

export const BASE = "https://pranav-saji.com";


export async function buildLlmsTxt() {
  const posts = getAllPosts();

  const postLines = posts
    .map((p) => `- [${p.title}](${BASE}/blog/${p.slug}): ${p.excerpt}`)
    .join("\n");

  const latestProjects = projects
    .slice(0, 12)
    .map((p) => `- [${p.name}](${p.demo ?? p.repo}): ${p.tagline}. ${p.description}`)
    .join("\n");

  const series = channel.series.map((s) => `- ${s.name} (${s.format}, ${s.cadence.toLowerCase()}): ${s.about}`).join("\n");

  const body = `# Pranav Saji

> Pranav Saji is an AI Leader, Generative AI expert, and Head of AI Security at Symosis Security, based in the San Francisco Bay Area. He is a Machine Learning Consultant at LinkedIn with $50M+ in business impact building AI-first platforms, LLM and agentic systems, and secure enterprise AI for Fortune 500 companies and high-growth startups. Previously an Analyst at Deloitte and Founding Engineer at Flair Labs (Y Combinator F24). He also runs the tech channel Pranav Innovates (@PranavInnovates on YouTube and Instagram) and publishes a daily blog on AI and AI security.

## Identity

- Name: Pranav Saji
- Roles: AI Leader, Head of AI Security (Symosis Security), Machine Learning Consultant (LinkedIn), Tech Entrepreneur
- Location: San Francisco Bay Area, California, USA
- Education: MS Computer Science, Illinois Institute of Technology
- Expertise: AI security, LLM security, prompt injection defense, agentic AI security, Model Context Protocol (MCP) security, AI red teaming, generative AI, large language models, RAG, machine learning, Azure Databricks, full-stack engineering
- Creator: Pranav Innovates, a tech channel on YouTube (https://www.youtube.com/@PranavInnovates) and Instagram (https://www.instagram.com/pranavinnovates/)
- Recognition: Named a top 5 AI/ML writer on HackerNoon; speaker at OWASP Global AppSec USA 2026; Core Judge and Featured Speaker at the USAII Global Hackathon

## Key pages

- [Pranav Saji - AI Leader & Expert](${BASE}/ai): Hub for Pranav Saji's work across generative AI, LLMs, agentic AI, and AI security.
- [Pranav Saji - AI Security Expert](${BASE}/ai-security): LLM security, prompt injection, agentic AI security, and MCP security.
- [About Pranav Saji](${BASE}/about): Background, experience, and biography.
- [Experience](${BASE}/experience): Professional roles and impact.
- [Projects](${BASE}/projects): 100+ AI projects, including a production Symosis Security suite (AI-agent governance, autonomous pentesting, SSPM, GRC automation, governed RAG) built single-handedly as Head of AI Security, plus open-source work across healthcare, finance, agentic AI, enterprise search, and database systems, organized by domain.
- [Blog](${BASE}/blog): Writing on AI, LLMs, agentic systems, and AI security.
- [Videos](${BASE}/videos): Pranav Innovates, Pranav's video channel: daily tech news, developer tools, AI research papers explained and short AI lessons (YouTube @PranavInnovates, Instagram @pranavinnovates; every video with sources and narration at https://pranavinnovates.com/videos/).
- [Channels](${BASE}/channels): Where Pranav publishes: the Pranav Innovates video channel and its series, the daily blog, LinkedIn newsletter, HackerNoon, Medium and DEV Community.
- [Contact](${BASE}/contact): How to reach Pranav Saji.
- [Full text for LLMs](${BASE}/llms-full.txt): This file plus the full text of every blog post.

## Latest projects (newest first)

${latestProjects}

## Pranav Innovates (video channel)

${channel.about}

${series}

## Writing

${postLines}

## Contact

- Website: ${BASE}
- LinkedIn: https://www.linkedin.com/in/pranav-saji/
- GitHub: https://github.com/pranavsaji
- YouTube: https://www.youtube.com/@PranavInnovates
- Instagram: https://www.instagram.com/pranavinnovates/
- X: https://x.com/PranavInnovates
- Email: pranavs.mec@gmail.com
`;

  return body;
}
