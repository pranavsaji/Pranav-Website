import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { stats, experiences, skillCategories, projects, symosisProjects, channel } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import DomainTiles from "@/components/DomainTiles";
import { jsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Pranav Saji - AI Leader, Tech Entrepreneur & Full-Stack Engineer | San Francisco",
  description:
    "Pranav Saji - AI Leader and Tech Entrepreneur in San Francisco. Head of AI Security at Symosis Security, ML Consultant at LinkedIn. $50M+ business impact across Fortune 500 clients and high-growth startups. Ex-Deloitte.",
  alternates: { canonical: "https://pranav-saji.com" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who is Pranav Saji?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pranav Saji is an AI Leader, Tech Entrepreneur, and Full-Stack Engineer based in San Francisco Bay Area. He is currently Head of AI Security at Symosis Security and Machine Learning Consultant at LinkedIn, with over $50M in business impact delivered across Fortune 500 clients and high-growth startups. Previously an Analyst at Deloitte serving Fortune 500 clients, and Founding Engineer at Flair Labs (Y Combinator F24).",
      },
    },
    {
      "@type": "Question",
      name: "What does Pranav Saji do?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pranav Saji builds AI-first platforms and enterprise security systems. He leads AI security engineering at Symosis Security and heads LinkedIn's Custom SSPM initiative on Azure Databricks. He has co-founded multiple startups and led engineering teams across AI, full-stack, and cloud infrastructure domains.",
      },
    },
    {
      "@type": "Question",
      name: "Where is Pranav Saji located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pranav Saji is based in the San Francisco Bay Area, California, USA.",
      },
    },
    {
      "@type": "Question",
      name: "What companies has Pranav Saji worked with?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pranav Saji has worked with LinkedIn (as ML Consultant), Deloitte (as Analyst serving Fortune 500 clients), and consulted for Fortune 500 enterprises and high-growth startups on AI security and machine learning initiatives. He also co-founded Referrio and served as Head of Engineering at BreatheIT, and was Founding Engineer at Flair Labs (YC F24).",
      },
    },
    {
      "@type": "Question",
      name: "What does Pranav Saji do in AI security?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pranav Saji is Head of AI Security at Symosis Security, where he specializes in securing AI and LLM applications. His work covers prompt injection defense, agentic AI security, AI red teaming, Model Context Protocol (MCP) security, and RAG pipeline security. He writes and speaks regularly on the LLM threat landscape and how enterprises can deploy AI safely.",
      },
    },
    {
      "@type": "Question",
      name: "Is Pranav Saji an AI security expert?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Pranav Saji is an AI security expert and AI Leader based in San Francisco. He leads AI security engineering at Symosis Security, publishes research on LLM and agentic-AI threats, is a top 5 AI/ML writer on HackerNoon, and serves as a judge and speaker at AI hackathons and conferences including OWASP Global AppSec USA 2026.",
      },
    },
  ],
};

const faqs = faqSchema.mainEntity.map((q) => ({
  q: q.name,
  a: q.acceptedAnswer.text,
}));

export default function Home() {
  const featured = experiences.slice(0, 3);
  const totalProjects = projects.length + symosisProjects.length;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background glows */}
        <div className="hero-glow w-[600px] h-[600px] bg-blue-600/10 top-0 left-1/4 -translate-x-1/2" style={{position:"absolute"}} />
        <div className="hero-glow w-[400px] h-[400px] bg-indigo-600/8 bottom-0 right-1/4" style={{position:"absolute"}} />

        <div className="container relative z-10 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <p className="text-blue-400 text-sm font-medium tracking-wide uppercase mb-4">
                San Francisco Bay Area
              </p>

              <h1 className="heading-xl text-white mb-4">
                Pranav{" "}
                <span className="text-gradient">Saji</span>
              </h1>

              <p className="text-slate-300 text-xl font-medium mb-4 leading-snug">
                AI Leader · Tech Entrepreneur
                <br />
                Engineer · Security
              </p>

              <p className="text-slate-400 text-base leading-relaxed mb-6 max-w-lg">
                I build AI systems that create real business leverage - $50M+ in impact
                across Fortune 100 companies and high-growth startups. Head of AI Security at{" "}
                <span className="text-slate-200">Symosis Security</span>{" "}
                and Machine Learning Consultant at{" "}
                <span className="text-slate-200">LinkedIn</span>.
                Previously Deloitte.
              </p>

              <p className="text-slate-400 text-base leading-relaxed mb-8 max-w-lg">
                Explore{" "}
                <Link href="/ai" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">
                  Pranav Saji&apos;s AI work
                </Link>{" "}
                across generative AI, LLMs, and agentic systems, or his focus on{" "}
                <Link href="/ai-security" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">
                  AI security
                </Link>
                .
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <Link href="/experience" className="btn btn-primary">
                  View Experience
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <a
                  href="https://www.linkedin.com/in/pranav-saji/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  LinkedIn
                </a>
                <Link href="/contact" className="btn btn-outline">
                  Contact
                </Link>
              </div>

              {/* Credential strip */}
              <div className="flex flex-wrap gap-2">
                {["Microsoft Certified", "Databricks Certified", "Oracle Certified", "Comptia Certified"].map((c) => (
                  <span
                    key={c}
                    className="text-xs px-3 py-1.5 rounded-md border border-white/8 text-slate-500 bg-white/[0.02]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Photo */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-blue-600/20 via-indigo-600/12 to-sky-400/8 rounded-3xl blur-3xl" />
                <div className="relative w-[min(320px,calc(100vw-48px))] h-[400px] sm:w-[360px] sm:h-[450px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-900/30">
                  <Image
                    src="/pranav-saji.png"
                    alt="Pranav Saji - AI Leader and Tech Entrepreneur in San Francisco Bay Area"
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 320px, 360px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040d1e]/40 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div className="divider mb-12" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.value} className="stat-card text-center">
                <div className="text-3xl sm:text-4xl font-bold text-gradient mb-2">{s.value}</div>
                <div className="text-slate-400 text-sm leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="divider mt-12" />
        </div>
      </section>

      {/* ── Projects preview ────────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div className="flex items-end justify-between mb-4">
            <div>
              <h2 className="heading-lg text-white">
                Featured <span className="text-gradient">Projects</span>
              </h2>
              <p className="text-slate-400 mt-2 text-sm">
                {totalProjects}+ projects across every domain I work in
              </p>
            </div>
            <Link
              href="/projects"
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 shrink-0"
            >
              View all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <p className="text-slate-400 text-sm leading-relaxed max-w-2xl mb-8">
            From a production security-product suite built as Head of AI Security
            at Symosis, to open-source AI across healthcare, finance, and agentic
            systems. Pick a domain to explore the work.
          </p>

          <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Recently shipped</h3>
          <div className="grid md:grid-cols-3 gap-5 mb-10">
            {projects.slice(0, 3).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>

          <DomainTiles compact />

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary">
              Explore all {totalProjects}+ projects
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="/projects#symosis" className="btn btn-outline">
              Symosis Security Suite
            </Link>
          </div>
        </div>
      </section>

      {/* ── Channel ─────────────────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div className="card p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">Watch</p>
              <h2 className="heading-md text-white mb-2">
                {channel.name} <span className="text-slate-500 text-base font-normal">{channel.handle}</span>
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">{channel.about}</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a href={channel.links[0].url} target="_blank" rel="noopener noreferrer me" className="btn btn-primary">
                YouTube
              </a>
              <Link href="/channels" className="btn btn-outline">All channels</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Experience ─────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="heading-lg text-white">
                Recent <span className="text-gradient">Experience</span>
              </h2>
              <p className="text-slate-400 mt-2 text-sm">Latest roles and impact</p>
            </div>
            <Link
              href="/experience"
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 shrink-0"
            >
              View all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="space-y-4">
            {featured.map((exp, i) => (
              <article key={i} className="card p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-white font-semibold text-base">{exp.role}</h3>
                    <p className="text-blue-400 text-sm mt-0.5">{exp.company}</p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <div className="text-slate-400 text-xs">{exp.period}</div>
                    <div className="text-slate-500 text-xs mt-0.5">{exp.location}</div>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {exp.points.slice(0, 2).map((p, j) => (
                    <li key={j} className="text-slate-400 text-sm leading-relaxed flex gap-2">
                      <span className="text-blue-500 mt-1 shrink-0 text-xs">›</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Skills preview ──────────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="heading-lg text-white">
                Technical <span className="text-gradient">Expertise</span>
              </h2>
              <p className="text-slate-400 mt-2 text-sm">Core technology stack</p>
            </div>
            <Link
              href="/skills"
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 shrink-0"
            >
              View all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillCategories.slice(0, 3).map((cat) => (
              <div key={cat.name} className="card p-5">
                <h3 className="text-white font-medium text-sm mb-3">{cat.name}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.slice(0, 6).map((skill) => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="heading-lg text-white">
                Frequently Asked <span className="text-gradient">Questions</span>
              </h2>
              <p className="text-slate-400 mt-2 text-sm">About Pranav Saji and his work in AI and security</p>
            </div>
            <div className="space-y-3">
              {faqs.map((item) => (
                <details key={item.q} className="card p-5 group">
                  <summary className="flex items-center justify-between cursor-pointer list-none text-white font-medium text-sm">
                    {item.q}
                    <svg
                      className="w-4 h-4 text-blue-400 shrink-0 transition-transform group-open:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="text-slate-400 text-sm leading-relaxed mt-3">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div className="card p-10 sm:p-14 text-center relative overflow-hidden">
            <div className="hero-glow w-64 h-64 bg-blue-600/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{position:"absolute"}} />
            <div className="relative z-10">
              <h2 className="heading-lg text-white mb-3">
                Let&apos;s <span className="text-gradient">Connect</span>
              </h2>
              <p className="text-slate-400 max-w-md mx-auto text-sm mb-8">
                Open to collaborations, speaking engagements, and select advisory roles in AI and security.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link href="/contact" className="btn btn-primary">Get in touch</Link>
                <a
                  href="https://www.linkedin.com/in/pranav-saji/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  View LinkedIn
                </a>
                <a
                  href="https://app.qwoted.com/sources/pranav-saji?utm_source=profile-sidebar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  Qwoted Profile
                </a>
                <a
                  href="https://www.linkedin.com/newsletters/7468174182753820672/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  Newsletter
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
