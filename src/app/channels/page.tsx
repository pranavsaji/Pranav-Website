import type { Metadata } from "next";
import Link from "next/link";
import { channel, writingChannels, siteConfig } from "@/lib/data";
import { getVideos, videoDay, videoSchema } from "@/lib/videos";
import { jsonLd } from "@/lib/jsonld";

// Latest videos come from the channel feed; refresh every 6 hours like /videos (must be a literal for Next).
export const revalidate = 21600;

const PAGE_URL = "https://pranav-saji.com/channels";

export const metadata: Metadata = {
  title: "Channels - Pranav Innovates on YouTube & Instagram, Newsletter and Blog",
  description:
    "Follow Pranav Saji: Pranav Innovates on YouTube (@PranavInnovates) and Instagram with daily tech news, dev tools ranked, AI research papers explained and AI lessons, plus his LinkedIn newsletter, HackerNoon, Medium and daily blog.",
  keywords: [
    "Pranav Innovates",
    "PranavInnovates",
    "Pranav Innovates YouTube",
    "Pranav Saji YouTube",
    "Pranav Saji Instagram",
    "AI news YouTube channel",
    "AI research papers explained",
    "dev tools ranked",
    "learn AI in 3 minutes",
    "Pranav Saji newsletter",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Pranav Saji's Channels - Pranav Innovates, Newsletter & Blog",
    description:
      "Daily tech news, dev tools ranked, AI papers explained and AI lessons on Pranav Innovates, plus writing on AI and AI security.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pranav Saji - Pranav Innovates" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pranav Saji's Channels - Pranav Innovates",
    description: "Daily tech news, dev tools ranked, AI papers explained and AI lessons.",
    creator: "@PranavInnovates",
  },
};

const faqs = [
  {
    q: "Does Pranav Saji have a YouTube channel?",
    a: "Yes. Pranav Saji runs Pranav Innovates (@PranavInnovates) on YouTube and Instagram. It covers the day's tech and AI news, developer tools ranked after hands-on testing, AI research papers explained, and short AI lessons.",
  },
  {
    q: "What is Pranav Innovates?",
    a: "Pranav Innovates is Pranav Saji's tech channel. It publishes Daily Tech News shorts, Dev Tools Ranked, Research Paper Explanation videos and the Learn AI in Under 3 Minutes series. Every video lists its sources on pranavinnovates.com.",
  },
  {
    q: "How are Pranav Innovates videos made?",
    a: "Pranav built his own production pipeline, Video Studio, which researches each story, drafts the script, cuts footage, adds captions and covers, and publishes to YouTube and Instagram.",
  },
  {
    q: "Where else does Pranav Saji publish?",
    a: "Pranav writes a daily blog on AI and AI security at pranav-saji.com/blog, a LinkedIn newsletter, and articles on HackerNoon (where he was named a top 5 AI/ML writer), Medium and DEV Community.",
  },
];

export default async function Channels() {
  const videos = await getVideos();
  const latest = videos.slice(0, 6);
  const countBySeries = new Map<string, number>();
  for (const v of videos) if (v.series) countBySeries.set(v.series, (countBySeries.get(v.series) ?? 0) + 1);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#page`,
        url: PAGE_URL,
        name: "Pranav Saji's Channels",
        isPartOf: { "@id": "https://pranav-saji.com/#website" },
        about: { "@id": "https://pranav-saji.com/#pranav-saji" },
        mainEntity: { "@id": `${PAGE_URL}#pranav-innovates` },
      },
      {
        "@type": "CreativeWorkSeries",
        "@id": `${PAGE_URL}#pranav-innovates`,
        name: channel.name,
        alternateName: channel.handle,
        description: channel.about,
        url: channel.links[0].url,
        sameAs: channel.links.map((l) => l.url),
        creator: { "@id": "https://pranav-saji.com/#pranav-saji" },
        inLanguage: "en",
        genre: ["Technology", "Artificial intelligence", "Software development"],
        hasPart: channel.series.map((s) => ({ "@type": "CreativeWorkSeries", name: s.name, description: s.about })),
        ...(latest.length ? { workExample: latest.map(videoSchema) } : {}),
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://pranav-saji.com" },
          { "@type": "ListItem", position: 2, name: "Channels", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />

      <div className="page-header">
        <div className="container">
          <p className="text-blue-400 text-sm font-medium tracking-wide uppercase mb-3">Follow along</p>
          <h1 className="heading-lg text-white">
            <span className="text-gradient">Channels</span>
          </h1>
          <p className="text-slate-400 mt-3 text-base max-w-2xl">
            Where I publish: my video channel Pranav Innovates, a daily blog on AI and AI security, and my newsletter and
            articles.
          </p>
        </div>
      </div>

      {/* ── Pranav Innovates ─────────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div className="card p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">Video channel</p>
                <h2 className="heading-md text-white mb-1">{channel.name}</h2>
                <p className="text-slate-500 text-sm mb-4">{channel.handle} on YouTube and Instagram</p>
                <p className="text-slate-300 leading-relaxed">{channel.about}</p>
              </div>
              {videos.length > 0 && (
                <div className="stat-card shrink-0 text-center px-8 py-6">
                  <p className="text-3xl font-bold text-white">{videos.length}+</p>
                  <p className="text-slate-400 text-xs mt-1">videos published</p>
                </div>
              )}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-8">
              {channel.links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 hover:border-blue-400/40 hover:bg-white/[0.04] transition-colors"
                >
                  <span className="block text-white text-sm font-medium">{l.label}</span>
                  <span className="block text-slate-500 text-xs mt-0.5">{l.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Series ───────────────────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <h2 className="heading-md text-white mb-2">
            The <span className="text-gradient">series</span>
          </h2>
          <p className="text-slate-400 text-sm mb-8">What you will find on the channel.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {channel.series.map((s) => (
              <article key={s.name} className="card p-6 flex flex-col">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-[11px] text-slate-400 bg-white/[0.04] border border-white/5 px-2 py-0.5 rounded">
                    {s.format}
                  </span>
                  <span className="text-[11px] font-medium text-blue-300">{s.cadence}</span>
                </div>
                <h3 className="text-white font-semibold text-base mb-2">{s.name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-1">{s.about}</p>
                {countBySeries.get(s.name) ? (
                  <p className="text-slate-500 text-xs mt-4">{countBySeries.get(s.name)} videos so far</p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Latest videos ────────────────────────────── */}
      {latest.length > 0 && (
        <section className="section-sm">
          <div className="container">
            <div className="flex items-end justify-between mb-8">
              <h2 className="heading-md text-white">
                Latest <span className="text-gradient">videos</span>
              </h2>
              <Link href="/videos" className="text-sm text-blue-400 hover:text-blue-300 transition-colors shrink-0">
                All videos
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {latest.map((v) => (
                <article key={v.url} className="card overflow-hidden">
                  {v.thumbnail && (
                    <a href={v.youtube ?? v.url} target="_blank" rel="noopener" aria-label={v.title}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={v.thumbnail} alt={v.title} loading="lazy" className="w-full aspect-video object-cover" />
                    </a>
                  )}
                  <div className="p-5">
                    <p className="text-slate-500 text-xs mb-2">
                      {[v.series, videoDay(v)].filter(Boolean).join(" · ")}
                    </p>
                    <h3 className="text-white font-semibold text-sm leading-snug">
                      <a href={v.url} target="_blank" rel="noopener" className="hover:text-blue-300 transition-colors">
                        {v.title}
                      </a>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Writing ──────────────────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <h2 className="heading-md text-white mb-2">
            In <span className="text-gradient">writing</span>
          </h2>
          <p className="text-slate-400 text-sm mb-8">Longer takes on AI, agents and AI security.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {writingChannels.map((w) => {
              const internal = w.url.startsWith(siteConfig.url);
              const href = internal ? w.url.slice(siteConfig.url.length) : w.url;
              const cls =
                "card p-5 block hover:border-blue-400/30 transition-colors";
              const body = (
                <>
                  <span className="block text-white font-medium text-sm">{w.name}</span>
                  <span className="block text-slate-500 text-xs mt-1">{w.detail}</span>
                </>
              );
              return internal ? (
                <Link key={w.url} href={href} className={cls}>{body}</Link>
              ) : (
                <a key={w.url} href={href} target="_blank" rel="noopener noreferrer me" className={cls}>{body}</a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────── */}
      <section className="section-sm">
        <div className="container max-w-3xl">
          <h2 className="heading-md text-white mb-6">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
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
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary">See what I build</Link>
            <Link href="/contact" className="btn btn-outline">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
