export const siteConfig = {
  name: "Pranav Saji",
  title: "Pranav Saji - AI Leader, Tech Entrepreneur & Full-Stack Engineer",
  description:
    "Pranav Saji is a Tech Entrepreneur, Generative AI Expert, Full-Stack Engineer, and Product Leader based in San Francisco Bay Area. Head of AI Security at Symosis Security, Machine Learning Consultant at LinkedIn. Ex-Deloitte.",
  url: "https://pranav-saji.com",
  email: "pranavs.mec@gmail.com",
  linkedin: "https://www.linkedin.com/in/pranav-saji/",
  github: "https://github.com/pranavsaji",
  qwoted: "https://app.qwoted.com/sources/pranav-saji?utm_source=profile-sidebar",
  newsletter: "https://www.linkedin.com/newsletters/7468174182753820672/",
  youtube: "https://www.youtube.com/@PranavInnovates",
  instagram: "https://www.instagram.com/pranavinnovates/",
  x: "https://x.com/PranavInnovates",
  channelSite: "https://pranavinnovates.com",
  medium: "https://medium.com/@pranavsaji",
  devto: "https://dev.to/pranav_saji",
  hackernoon: "https://hackernoon.com/u/pranavsaji",
  location: "San Francisco Bay Area",
};

// Pranav Innovates: the video channel. Series mirror the channel's own line-up (video-studio app/library.py).
export const channel = {
  name: "Pranav Innovates",
  handle: "@PranavInnovates",
  about:
    "Pranav Saji's tech channel on YouTube and Instagram: the day's tech news, developer tools ranked and tested, AI research papers explained, and AI lessons in under three minutes. Every video lists its sources.",
  links: [
    { label: "YouTube", handle: "@PranavInnovates", url: "https://www.youtube.com/@PranavInnovates" },
    { label: "Instagram", handle: "@pranavinnovates", url: "https://www.instagram.com/pranavinnovates/" },
    { label: "X", handle: "@PranavInnovates", url: "https://x.com/PranavInnovates" },
    { label: "Guides & sources", handle: "pranavinnovates.com", url: "https://pranavinnovates.com" },
  ],
  series: [
    {
      name: "Daily Tech News",
      format: "Short, 9:16",
      cadence: "Daily",
      about: "The day's most important tech and AI stories in under a minute, each with its sources.",
    },
    {
      name: "Dev Tools Ranked",
      format: "Short, 9:16",
      cadence: "Regular",
      about: "Developer tools ranked after testing them on my own laptop, with step-by-step guides on pranavinnovates.com.",
    },
    {
      name: "Research Paper Explanation",
      format: "Long, 16:9",
      cadence: "Regular",
      about: "New AI research papers explained clearly: what they found, how, and why it matters for people building AI.",
    },
    {
      name: "Learn AI in Under 3 Minutes",
      format: "Lesson, 16:9 + Reel",
      cadence: "Regular",
      about: "Short lessons on core AI ideas, from embeddings to agents, for engineers and curious non-engineers alike.",
    },
    {
      name: "Tech Shorts & Explainers",
      format: "Short, 9:16",
      cadence: "Regular",
      about: "Quick explainers on the tools, launches and security incidents everyone is talking about.",
    },
  ],
};

// Where Pranav publishes in writing. Shown on /channels; also in the Person schema's sameAs.
export const writingChannels = [
  { name: "Blog", detail: "Daily posts on AI and AI security", url: "https://pranav-saji.com/blog" },
  { name: "LinkedIn newsletter", detail: "AI leadership and security, in depth", url: "https://www.linkedin.com/newsletters/7468174182753820672/" },
  { name: "HackerNoon", detail: "Named a top 5 AI/ML writer", url: "https://hackernoon.com/u/pranavsaji" },
  { name: "Medium", detail: "Technical deep-dives", url: "https://medium.com/@pranavsaji" },
  { name: "DEV Community", detail: "Developer-focused write-ups", url: "https://dev.to/pranav_saji" },
  { name: "RSS feed", detail: "Every blog post, as it ships", url: "https://pranav-saji.com/feed.xml" },
];

export const experiences = [
  {
    company: "Symosis Security",
    role: "Head of AI Security",
    period: "Dec 2024 - Present",
    location: "San Francisco Bay Area",
    current: true,
    points: [
      "Building Security, ML, and GenAI workflows for security analytics, evidence-based risk scoring, and audit-ready reporting.",
      "Engineering reliable SaaS API ingestion pipelines with strong operational hygiene: retries, rate limiting, pagination, and schema evolution handling.",
      "Shipping production systems that accelerate security reviews and reduce manual compliance effort across enterprise and public sector programs.",
    ],
  },
  {
    company: "LinkedIn",
    role: "Machine Learning Consultant",
    period: "Dec 2024 - Present",
    location: "San Francisco Bay Area",
    current: true,
    points: [
      "Leading LinkedIn InfoSec's Custom SSPM initiative on Azure Databricks, spanning 21+ applications across 50+ environments.",
      "Designed and implemented a Python-based AI agent using LangChain to automate Jira-based InfoSec ticket triage - achieving 90% accuracy vs. a 70% target, delivering 2 quarters of time savings.",
      "Developed 3 custom tools with dynamic workflows, deployed on Azure with Azure Key Vault and LangSmith for observability.",
    ],
  },
  {
    company: "Referrio.io",
    role: "Co-Founder & CTO",
    period: "Feb 2025 - Aug 2025",
    location: "San Francisco Bay Area",
    current: false,
    points: [
      "Architected and delivered an AI-powered dual-platform MVP in 2 months - 66% ahead of the planned 6-month timeline.",
      "Built with Next.js, Node.js, Python, Prisma, Docker, GCP; deployed via Nginx and Cloudflare (WAF, CDN, SSL).",
      "Integrated AI-driven candidate scoring, real-time notification systems, and Stripe for automated referral payouts.",
    ],
  },
  {
    company: "BreatheIT",
    role: "Head of Engineering",
    period: "Nov 2024 - Jul 2025",
    location: "United States",
    current: false,
    points: [
      "Led full-stack and ML team building a GenAI recommendation platform across iOS, Android, and Web using React Native and React.",
      "Scaled a 15+ member engineering team; drove a 60% increase in user satisfaction and 50% boost in engagement.",
      "Designed AI-guided journaling, goal tracking, and wellness challenges with HIPAA/GDPR compliance.",
    ],
  },
  {
    company: "BreatheIT",
    role: "Founding Engineer",
    period: "Jul 2024 - Nov 2024",
    location: "United States",
    current: false,
    points: [
      "Architected mobile (React Native) and web (React) applications with a Node.js + PostgreSQL backend on GCP microservices.",
      "Implemented real-time notifications, Stripe reward systems, and AI-powered journaling features that drove a 60% increase in user satisfaction.",
    ],
  },
  {
    company: "Syndicate Bio",
    role: "AI Consultant",
    period: "Nov 2024 - Jul 2025",
    location: "Chicago, IL",
    current: false,
    points: [
      "Independently built 4 mission-critical platforms: Site Registration, Hospital Portal, Admin Dashboard, and Sponsor Portal.",
      "Delivered 70+ secure, production-grade workflows with microservices, RBAC, JWT authentication, and full CI/CD automation.",
      "Designed a HIPAA/GDPR-compliant Trusted Research Environment using AWS Glue, Lambda, S3, KMS, Athena, SageMaker, and DynamoDB for hospitals across Africa.",
    ],
  },
  {
    company: "Flair Labs (YC F24)",
    role: "Founding Engineer",
    period: "Sep 2024 - Nov 2024",
    location: "United States",
    current: false,
    points: [
      "Single-handedly built a full-stack GenAI-powered real estate platform using Flask and React with natural language property search.",
      "Engineered a GenAI workflow that extracts property traits from natural language queries, dynamically generates SQL, and fetches matching listings from Redfin/Zillow-scraped datasets.",
      "Integrated RCS/SMS-based messaging for real-time property insights and direct agent interaction.",
    ],
  },
  {
    company: "LinkedIn",
    role: "AI/ML Data Scientist",
    period: "Mar 2024 - May 2024",
    location: "Sunnyvale, CA",
    current: false,
    points: [
      "Built a RAG chatbot using Azure OpenAI that reduced document processing time by 83%, saving millions for the company.",
      "Achieved a 40% increase in user engagement through AI solutions for InfoSec analysis of ISO and SOC2 reports.",
      "Leveraged Azure AI Search, LangChain, Azure Functions, Key Vault, and Blob Storage.",
    ],
  },
  {
    company: "CREWASIS.AI",
    role: "Data Scientist",
    period: "Aug 2024 - Oct 2024",
    location: "United States",
    current: false,
    points: [
      "Developed a GenAI-based solution analyzing text and video data to extract key market insights for Fortune 500 clients.",
    ],
  },
  {
    company: "Illinois Institute of Technology",
    role: "Graduate Teaching Assistant",
    period: "Sep 2023 - May 2024",
    location: "Chicago, IL",
    current: false,
    points: [
      "Assisted in teaching Advanced Database Organization and Computer Networks courses.",
      "Supported students on machine learning projects and mentored on database and networking concepts.",
    ],
  },
  {
    company: "Deloitte India",
    role: "Analyst",
    period: "Nov 2020 - Jul 2022",
    location: "Bengaluru, India",
    current: false,
    points: [
      "Led credit card fraud detection system development - achieved 25% reduction in false positives using XGBoost, Apache Kafka, and Airflow.",
      "Built healthcare PDF data extraction pipeline with CNN, PyTesseract, and spaCy - 75% increase in processing efficiency.",
      "Delivered real-time analytics solutions for Fortune 500 financial and healthcare clients.",
    ],
  },
];

export const skillCategories = [
  {
    name: "AI & Machine Learning",
    skills: [
      "Generative AI", "LangChain", "LLMs", "RAG", "TensorFlow", "PyTorch",
      "XGBoost", "NLP", "Computer Vision", "Deep Learning", "LangSmith",
    ],
  },
  {
    name: "Frontend Engineering",
    skills: [
      "React", "Next.js", "React Native", "TypeScript", "Tailwind CSS",
      "Flutter", "Redux", "Framer Motion", "Responsive Design",
    ],
  },
  {
    name: "Backend & APIs",
    skills: [
      "Node.js", "Python", "FastAPI", "Flask", "Prisma", "PostgreSQL",
      "REST APIs", "GraphQL", "Microservices", "JWT Auth",
    ],
  },
  {
    name: "Cloud & DevOps",
    skills: [
      "Azure", "AWS", "GCP", "Docker", "Kubernetes", "Nginx",
      "Cloudflare", "CI/CD", "Azure Databricks", "GitHub Actions",
    ],
  },
  {
    name: "AI Security",
    skills: [
      "SSPM", "HIPAA/GDPR", "RBAC", "Azure Key Vault",
      "SOC2 Analysis", "Threat Management", "Zero Trust", "Adaptive Shield",
    ],
  },
  {
    name: "Data Engineering",
    skills: [
      "Apache Kafka", "Apache Airflow", "Apache Spark", "SQL",
      "DynamoDB", "Azure AI Search", "ETL Pipelines", "Smartsheet",
    ],
  },
];

export const education = [
  {
    school: "Illinois Institute of Technology",
    degree: "Master of Science - Computer Science",
    specialization: "Specialization in Artificial Intelligence",
    location: "Chicago, IL",
  },
  {
    school: "International Institute of Information Technology Bangalore",
    degree: "Executive Post Graduate Programme",
    specialization: "Machine Learning and Artificial Intelligence",
    location: "Bangalore, India",
  },
  {
    school: "Model Engineering College",
    degree: "Bachelor of Technology - Electronics & Communications Engineering",
    specialization: "",
    location: "Kerala, India",
  },
];

export const certifications: {
  name: string;
  issuer: string;
  note?: string;
  url?: string;
}[] = [
  {
    name: "Claude Certified Architect - Professional",
    issuer: "Anthropic",
    note: "Perfect score: 996 / 100% in every category",
    url: "https://www.credly.com/badges/a2858ff6-9cff-4d7b-8606-159a5e9bdc57/public_url",
  },
  { name: "CompTIA Security+", issuer: "CompTIA" },
  { name: "Microsoft Certified: Azure AI Engineer Associate", issuer: "Microsoft" },
  { name: "Oracle Cloud Infrastructure 2024 Generative AI Certified Professional", issuer: "Oracle" },
  { name: "Academy Accreditation - Azure Databricks Platform Architect", issuer: "Databricks" },
  { name: "Academy Accreditation - Databricks Fundamentals", issuer: "Databricks" },
  { name: "Academy Accreditation - Generative AI Fundamentals", issuer: "Databricks" },
  { name: "Building Agentic Workflows with LlamaIndex", issuer: "DataCamp" },
  { name: "Multi-Agent Systems with LangGraph", issuer: "DataCamp" },
  { name: "Building Scalable Agentic Systems", issuer: "DataCamp" },
  { name: "Career Essentials in Generative AI by Microsoft and LinkedIn", issuer: "Microsoft" },
  { name: "Generative AI: Working with Large Language Models", issuer: "LinkedIn" },
  { name: "Installing, Running and Testing LLMs on Your Local Computer", issuer: "LinkedIn" },
  { name: "Introduction to TensorFlow for Artificial Intelligence, Machine Learning, and Deep Learning", issuer: "Coursera" },
  { name: "Neural Networks and Deep Learning", issuer: "Coursera" },
  { name: "Structuring Machine Learning Projects", issuer: "Coursera" },
  { name: "Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization", issuer: "Coursera" },
  { name: "Introduction to FPGA Design for Embedded Systems", issuer: "Coursera" },
];

export const publications = [
  {
    title: "RF Sensor for Food Adulteration Detection",
    description:
      "Research leveraging Radio Frequency sensors to detect food adulteration, combining signal processing techniques with machine learning classifiers for accurate, non-destructive detection.",
    tags: ["RF Sensors", "Signal Processing", "Machine Learning", "Food Safety"],
    url: "https://www.jpier.org/issues/volume.html?paper=20090103",
  },
  {
    title: "Emotion Detection in Speech Using CNN",
    description:
      "Deep learning approach using Convolutional Neural Networks for real-time emotion recognition in speech signals, achieving high accuracy across multiple emotional states.",
    tags: ["CNN", "Deep Learning", "NLP", "Speech Analysis"],
    url: "https://ijircce.com/admin/main/storage/app/pdf/k4xULe5uygjmxMGOHpDQmSI6HvvdVeqtdeK8jo0M.pdf",
  },
];

export const writings = [
  {
    title: "Your AI Agent Trusts Its Tools Too Much",
    outlet: "HackerNoon",
    date: "2026-06-03",
    description:
      "Tool poisoning turns an AI agent's most trusted input, its tool descriptions, into an attack surface. How MCP poisoning works, the real incidents from 2025 and 2026, and what to actually do about it.",
    tags: ["AI Security", "MCP", "Prompt Injection", "Tool Poisoning", "LLM Security"],
    url: "https://hackernoon.com/your-ai-agent-trusts-its-tools-too-much",
  },
];

export const stats = [
  { value: "$50M+", label: "Business impact delivered across clients & ventures" },
  { value: "5+", label: "AI companies founded, co-founded, or led as CTO / Head of Engineering" },
  { value: "20+", label: "Clients from Fortune 100 companies to multiple successful startups" },
];

// Project domains - each maps to a real vertical Pranav has shipped AI in.
// `accent` drives the category pill + filter color on /projects.
export const projectCategories = [
  {
    slug: "ai-security",
    name: "AI Security & Governance",
    tagline:
      "Securing agents, non-human identities, and the AI tool layer for enterprises.",
    accent: "red",
  },
  {
    slug: "agentic",
    name: "Agentic AI & Multi-Agent Systems",
    tagline:
      "Autonomous and multi-agent systems that plan, use tools, and get real work done.",
    accent: "indigo",
  },
  {
    slug: "healthcare",
    name: "Healthcare AI",
    tagline:
      "Clinical assistants, diagnostic models, and patient-facing AI built for a regulated space.",
    accent: "emerald",
  },
  {
    slug: "finance",
    name: "Finance & Fintech AI",
    tagline:
      "Financial RAG, fraud detection, and risk modeling for banking and markets.",
    accent: "amber",
  },
  {
    slug: "enterprise",
    name: "Enterprise AI & Search",
    tagline:
      "Knowledge graphs, semantic search, and LLM platforms wired into real business data.",
    accent: "blue",
  },
  {
    slug: "content",
    name: "Content & Media Generation",
    tagline:
      "Generative pipelines for writing, video, audio, and research at scale.",
    accent: "fuchsia",
  },
  {
    slug: "devtools",
    name: "Developer & Productivity Tools",
    tagline:
      "LLM-powered tooling that speeds up how people build, apply, and ship.",
    accent: "cyan",
  },
  {
    slug: "applied-ml",
    name: "Applied ML & Consumer Apps",
    tagline:
      "Forecasting, computer vision, and full-stack products shipped to real users.",
    accent: "violet",
  },
  {
    slug: "systems",
    name: "Systems & Databases",
    tagline:
      "Database internals written from scratch in C: storage, buffering, records, and indexing.",
    accent: "orange",
  },
];

export type Project = {
  name: string;
  slug: string;
  category: string;
  tagline: string;
  description: string;
  tags: string[];
  language: string;
  repo?: string;
  demo?: string;
  year: number;
  featured?: boolean;
};

// Curated from github.com/pranavsaji. `repo` is the source; `demo` is a live deployment where one exists.
// A product whose source is private has no `repo`; its card links to the live site only.
export const projects: Project[] = [
  // ===== Latest builds (Q4 2026), newest first =====
  {
    name: "Threatline",
    slug: "threatline",
    category: "ai-security",
    tagline: "Security review that gates Jira Done and the merge",
    description:
      "Every Jira work item gets a cited AI threat model, and the threats that matter become requirements. Neither the Done transition nor the Bitbucket/GitHub merge goes through until each one is verified or its risk is accepted by someone allowed to accept it. On real Kubernetes designs that later got a CVE it caught 80.6% of 72 risks, and its fix checker passed 0 false fixes out of 22.",
    tags: ["AI Threat Modeling", "Secure SDLC", "Jira", "DevSecOps"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/threatline",
    year: 2026,
    featured: true,
  },
  {
    name: "Exorcist 98",
    slug: "exorcist-98",
    category: "ai-security",
    tagline: "The 90s antivirus, resurrected for AI coding agents",
    description:
      "Scans a repository for hidden instructions and risky agent settings in the files seven coding agents read, using 54 open YAML virus definitions, and runs a Shield between your agent and its MCP servers that pins every tool, blocks rug pulls and secret exfiltration, and keeps a tamper-evident hash-chained log. Kiroween 2026 entry with 4,000+ tests.",
    tags: ["AI Agent Security", "MCP Security", "Prompt Injection", "Kiro"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/exorcist-98",
    demo: "https://exorcist-98.vercel.app",
    year: 2026,
    featured: true,
  },
  {
    name: "Exorcist 98 for Kiro Crew",
    slug: "exorcist-98-crew",
    category: "ai-security",
    tagline: "A nightly sentry agent that patrols your workspace",
    description:
      "A Kiro Crew app that scans watched project folders every night with the Exorcist 98 scanner, reports MCP tools whose descriptions changed after approval, and quarantines flagged files on request. The sentry agent reports through one read-only tool and never sees the scanned text, so a hijack attempt cannot reach it.",
    tags: ["Agent Security", "Kiro Crew", "MCP", "Scheduled Agents"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/exorcist-98-crew",
    year: 2026,
  },
  {
    name: "Quartermaster AI + TrustRail",
    slug: "quartermaster-ai",
    category: "agentic",
    tagline: "Autonomous purchasing for small businesses. The AI can be fooled, the money can't",
    description:
      "An AI purchasing assistant for restaurants that forecasts stock, researches suppliers and proposes carts, paired with TrustRail, a payment guard that checks every order against the owner's rules in code, signs the approved cart and re-checks it before PayPal captures. In a simulated hijack, 0 of 28,000 attack attempts moved money outside the rules. Built for the PayPal AI Hackathon 2026.",
    tags: ["Agentic Payments", "PayPal", "AI Security", "Policy Engine"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/quartermaster-ai",
    demo: "https://quartermaster-web-o0df.onrender.com",
    year: 2026,
    featured: true,
  },
  {
    name: "Lingo Pal VR",
    slug: "lingo-pal-vr",
    category: "applied-ml",
    tagline: "Speak French at seven Paris shop counters in WebXR",
    description:
      "A hands-first French-learning app for Meta Quest built on Meta's Immersive Web SDK. An AI shopkeeper powered by Claude, using tools the game validates, serves your order, counts your change aloud, tests you with wrong change and plans tomorrow's practice from your weak words. Entry for the Meta VR Start Developer Competition 2026.",
    tags: ["WebXR", "Meta Quest", "Language Learning", "Claude"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/lingo-pal-vr",
    demo: "https://lingo-pal-vr.vercel.app",
    year: 2026,
  },
  {
    name: "Lingo Pal",
    slug: "lingo-pal",
    category: "applied-ml",
    tagline: "Learn French from A1 to C2 with an AI tutor",
    description:
      "A complete French course: lessons, a frequency-ranked word bank, spaced review, DELF and DALF practice papers, a conjugation trainer, pronunciation and listening drills, writing correction and AI conversation partners with hands-free talking. Passwordless accounts sync progress across devices.",
    tags: ["EdTech", "Language Learning", "AI Tutor", "Spaced Repetition"],
    language: "TypeScript",
    demo: "https://lingopal-seven.vercel.app",
    year: 2026,
  },
  {
    name: "IELTS Helper",
    slug: "ielts-helper",
    category: "applied-ml",
    tagline: "IELTS Academic and General Training prep with AI marking",
    description:
      "Full mock tests, Reading and Listening drills, AI-marked Writing and Speaking and a personal study plan for both IELTS tests, tuned to the band each learner needs (for example CLB 10 for Canadian immigration).",
    tags: ["EdTech", "IELTS", "AI Grading", "Speech"],
    language: "TypeScript",
    demo: "https://ielts-helper-five.vercel.app",
    year: 2026,
  },
  {
    name: "Talktomyhand",
    slug: "talktomyhand",
    category: "devtools",
    tagline: "Voice dictation for Mac: hold fn, speak, get clean text",
    description:
      "A native, Apple-notarized macOS app. Hold fn to dictate into any app and AI cleanup removes fillers, applies self-corrections and formats lists, numbers and emails. Includes an on-device mode where audio never leaves the Mac, a personal dictionary, Command Mode for editing selected text by voice, and a Homebrew tap.",
    tags: ["macOS", "Swift", "Speech-to-Text", "Productivity"],
    language: "Swift",
    repo: "https://github.com/pranavsaji/talktomyhand-releases",
    demo: "https://talktomyhand-api.vercel.app",
    year: 2026,
  },
  {
    name: "Decisions API Benchmark",
    slug: "decisions-api-benchmark",
    category: "enterprise",
    tagline: "OpenAI's Decisions API vs the Responses API, measured",
    description:
      "An open benchmark of OpenAI's beta Decisions API against the Responses API on the same model for intent routing, prompt-injection screening and a third classification task, with a trained small model and a plain logistic-regression control on the same examples. Reports accuracy, calibration, latency and cost side by side.",
    tags: ["LLM Evaluation", "OpenAI", "Benchmarking", "Classification"],
    language: "Python",
    repo: "https://github.com/pranavsaji/decisions-api-benchmark",
    year: 2026,
  },
  {
    name: "Lesion Check",
    slug: "lesion-check",
    category: "healthcare",
    tagline: "Testing OpenAI's Decisions API on skin-cancer images",
    description:
      "A benign-vs-malignant skin-lesion classifier evaluated on 500 images from the public HAM10000 dataset, compared head to head with the Responses API on the same model, with a web UI showing every result. The Decisions API was about 22 times faster, and the write-up is candid that neither endpoint was accurate enough for clinical use. Research demonstration only.",
    tags: ["Medical Imaging", "Model Evaluation", "OpenAI", "HAM10000"],
    language: "Python",
    repo: "https://github.com/pranavsaji/cancer-detection",
    year: 2026,
  },
  {
    name: "Caseline",
    slug: "caseline",
    category: "agentic",
    tagline: "An AI intake employee for law firms",
    description:
      "A voice agent that answers calls in a natural voice, qualifies leads against each firm's rules, books consults and syncs structured records into Clio, Filevine or Litify. The same brain handles SMS and email threads and chases webform leads within seconds under TCPA rules. Built on LiveKit Agents with Deepgram, Cartesia and health-checked provider failover; a 50-call load test passed.",
    tags: ["Voice AI", "LiveKit", "Legal Tech", "Lead Qualification"],
    language: "Python",
    repo: "https://github.com/pranavsaji/caseline",
    year: 2026,
  },
  {
    name: "Document Signer",
    slug: "document-signing-app",
    category: "devtools",
    tagline: "A minimal e-signature app that exports signed PDFs",
    description:
      "Upload a PDF or load one by URL, draw or type a signature, place, drag and resize fields on any page, and export a flattened signed PDF. Built with Next.js, Zustand, react-pdf and pdf-lib.",
    tags: ["Next.js", "PDF", "E-Signature", "TypeScript"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/document-signing-app",
    year: 2025,
  },

  // ===== AI Security & Governance =====
  {
    name: "Attack Surface Intel",
    slug: "attack-surface-intel",
    category: "ai-security",
    tagline: "AI-powered external attack surface management",
    description:
      "External attack surface management and cyber threat intelligence platform that maps an organization's internet-facing footprint and enriches it with AI-driven risk analysis, giving security teams a live, prioritized view of exposure.",
    tags: ["Attack Surface Management", "Threat Intelligence", "Cybersecurity", "OSINT"],
    language: "Python",
    repo: "https://github.com/pranavsaji/attack-surface-intel",
    year: 2026,
  },
  {
    name: "Fake Finder",
    slug: "fake-finder",
    category: "ai-security",
    tagline: "AI misinformation and fake-content detector",
    description:
      "Detection system that flags AI-generated and manipulated content, helping teams defend against misinformation and synthetic-media fraud, an increasingly weaponized threat vector for enterprises.",
    tags: ["Misinformation", "Deepfake Detection", "Content Integrity", "ML"],
    language: "Python",
    repo: "https://github.com/pranavsaji/fake-finder",
    year: 2026,
  },
  {
    name: "Plagiarism Detector",
    slug: "plagiarism-detector",
    category: "ai-security",
    tagline: "AI-assisted originality and plagiarism checker",
    description:
      "Semantic plagiarism detection that goes beyond string matching to catch paraphrased and AI-rewritten copying using embedding-based similarity.",
    tags: ["Plagiarism Detection", "Embeddings", "NLP", "Content Integrity"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/plagiarism-detector",
    year: 2026,
  },
  {
    name: "Autonomous Standards Compiler",
    slug: "autonomous-standards-compiler",
    category: "ai-security",
    tagline: "Compile security standards into structured controls",
    description:
      "An autonomous pipeline that compiles regulatory standards and security policy text into structured, machine-readable requirements and controls, turning dense compliance documents into data that governance tooling can act on.",
    tags: ["Compliance Automation", "GRC", "Policy as Code", "NLP"],
    language: "Python",
    repo: "https://github.com/pranavsaji/Autonomous-Standards-Compiler",
    year: 2025,
  },

  // ===== Agentic AI & Multi-Agent Systems =====
  {
    name: "RFP Autopilot",
    slug: "rfp-autopilot",
    category: "agentic",
    tagline: "Multi-agent system that writes winning RFP responses",
    description:
      "Agentic RFP autopilot that decomposes a request for proposal, researches answers across a knowledge base, and drafts compliant, on-brand responses with a coordinated team of specialized agents, collapsing days of proposal work into hours.",
    tags: ["Multi-Agent", "RFP Automation", "LLM Orchestration", "RAG", "Agentic AI"],
    language: "Python",
    repo: "https://github.com/pranavsaji/rfp-autopilot",
    featured: true,
    year: 2026,
  },
  {
    name: "LangGraph Multi-Agent System",
    slug: "langgraph-multi-agent-system",
    category: "agentic",
    tagline: "Stateful multi-agent orchestration with LangGraph",
    description:
      "A multi-agent orchestration framework built on LangGraph, wiring specialized agents into a stateful graph with shared memory, tool routing, and human-in-the-loop checkpoints, a reference architecture for production agent workflows.",
    tags: ["LangGraph", "Multi-Agent", "Orchestration", "LLMOps", "Agentic AI"],
    language: "Jupyter Notebook",
    repo: "https://github.com/pranavsaji/langgraph-multi-agent-system",
    featured: true,
    year: 2026,
  },
  {
    name: "Multi-Agent Workflows (LlamaIndex)",
    slug: "multiagents-llamaindex",
    category: "agentic",
    tagline: "Collaborative agent workflows on LlamaIndex",
    description:
      "Multi-agent workflows built with LlamaIndex, coordinating retrieval, reasoning, and tool-using agents over enterprise documents to answer complex, multi-step questions.",
    tags: ["LlamaIndex", "Multi-Agent", "RAG", "Agent Workflows"],
    language: "Jupyter Notebook",
    repo: "https://github.com/pranavsaji/multiagents-llamaindex",
    year: 2026,
  },
  {
    name: "Multi-Agent Task Automation",
    slug: "multi-agent-system",
    category: "agentic",
    tagline: "Agents that collaborate to automate tasks end to end",
    description:
      "A multi-agent system for collaborative task automation, where planner, worker, and reviewer agents divide a goal, execute in parallel, and reconcile results.",
    tags: ["Multi-Agent", "Task Automation", "Agent Collaboration", "Node.js"],
    language: "JavaScript",
    repo: "https://github.com/pranavsaji/multi-agent-system",
    year: 2026,
  },
  {
    name: "AI Code Review Agent",
    slug: "ai-code-review-agent",
    category: "agentic",
    tagline: "Autonomous agent that reviews pull requests",
    description:
      "An autonomous code-review agent that reads diffs, reasons about correctness and security, and posts actionable review comments, bringing consistent senior-level review to every pull request.",
    tags: ["Code Review", "Autonomous Agent", "DevSecOps", "LLM"],
    language: "Python",
    repo: "https://github.com/pranavsaji/ai-code-review-agent",
    year: 2025,
  },
  {
    name: "Job Scout Agent",
    slug: "job-scout-agent",
    category: "agentic",
    tagline: "Autonomous agent that hunts and ranks jobs",
    description:
      "An autonomous agent that continuously scouts job boards, matches roles against a candidate profile, and ranks the best-fit opportunities without manual searching.",
    tags: ["Autonomous Agent", "Job Search", "Web Automation", "LLM"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/job-scout-agent",
    year: 2025,
  },
  {
    name: "RFP Builder",
    slug: "rfp-builder",
    category: "agentic",
    tagline: "AI-assisted RFP response builder",
    description:
      "An AI-assisted builder for drafting and structuring RFP responses section by section, keeping proposal answers compliant and on-brand, the interactive counterpart to the fully autonomous RFP Autopilot.",
    tags: ["RFP Automation", "Proposal Writing", "LLM", "Agentic AI"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/rfp-builder",
    year: 2026,
  },
  {
    name: "Logistics Integrations Assistant",
    slug: "logistics-integrations-assistant",
    category: "agentic",
    tagline: "AI assistant for logistics system integrations",
    description:
      "An AI assistant that helps logistics teams stand up system integrations, guiding connector configuration and integration workflows so carriers, warehouses, and order systems talk to each other faster.",
    tags: ["Logistics", "System Integration", "AI Assistant", "Workflow Automation"],
    language: "Python",
    repo: "https://github.com/pranavsaji/logistics-integrations-assistant",
    year: 2026,
  },

  // ===== Healthcare AI =====
  {
    name: "Substantia",
    slug: "substantia",
    category: "healthcare",
    tagline: "Deterministic regulatory reasoning for FDA 510(k) and EU MDR",
    description:
      "A regulatory reasoning platform for medical device submissions built on one principle: the model reasons, drafts, and explains, while deterministic code classifies, decides equivalence, enforces gates, and binds citations. Every published claim traces to a source through a knowledge graph, backed by a hash-chained audit ledger and eval gates that guard against hallucination in a submission where accuracy is legally binding.",
    tags: ["Regulatory AI", "FDA 510(k)", "EU MDR", "Knowledge Graph", "Audit Ledger", "Compliance"],
    language: "Python",
    repo: "https://github.com/pranavsaji/substantia",
    featured: true,
    year: 2026,
  },
  {
    name: "Dental AI Platform",
    slug: "dental-ai-platform",
    category: "healthcare",
    tagline: "AI-native operating system for multi-location dental groups",
    description:
      "An intelligent control plane that sits above a legacy practice management system (OpenDental), mirrors on-prem data to the cloud through an idempotent edge synchronizer, and orchestrates LangGraph agents for scheduling, billing, and clinical workflows on Temporal-durable execution, with a human approval gate in front of every consequential action. A patient cancellation in the PMS triggers an agent that backfills the slot and books the replacement appointment back into OpenDental, end to end.",
    tags: ["Healthcare", "LangGraph", "Temporal", "Multi-Agent", "EHR Integration", "pgvector"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/dental-ai-platform",
    featured: true,
    year: 2026,
  },
  {
    name: "Cura Healthcare",
    slug: "cura-healthcare",
    category: "healthcare",
    tagline: "AI-first healthcare experience",
    description:
      "A healthcare application that brings AI into the patient journey, from intake and triage to guidance, designed for the trust and clarity a clinical setting demands.",
    tags: ["Healthcare", "Patient Experience", "AI Assistant", "Full-Stack"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/cura-healthcare",
    featured: true,
    year: 2026,
  },
  {
    name: "PatientCare RAG Bot",
    slug: "patientcare-rag-bot",
    category: "healthcare",
    tagline: "Grounded clinical Q&A over medical knowledge",
    description:
      "A retrieval-augmented chatbot that answers patient-care questions grounded in a curated medical knowledge base, reducing hallucination risk in a domain where accuracy is non-negotiable.",
    tags: ["Healthcare", "RAG", "Clinical NLP", "Vector Search", "LLM"],
    language: "Python",
    repo: "https://github.com/pranavsaji/Patientcare_RAG_Bot",
    year: 2025,
  },
  {
    name: "Melanoma Detection",
    slug: "melanoma-detection",
    category: "healthcare",
    tagline: "CNN skin-cancer classifier from dermoscopic images",
    description:
      "A custom convolutional neural network that classifies melanoma and other skin conditions from dermoscopic images, applying deep learning to early cancer screening.",
    tags: ["Medical Imaging", "Computer Vision", "CNN", "TensorFlow", "Deep Learning"],
    language: "Jupyter Notebook",
    repo: "https://github.com/pranavsaji/Melanoma-Detection",
    year: 2024,
  },
  {
    name: "BreatheIT MCP",
    slug: "breatheit-mcp",
    category: "healthcare",
    tagline: "MCP server for a wellness platform",
    description:
      "A Model Context Protocol server for the BreatheIT wellness platform, exposing platform data and actions to AI agents through the emerging standard for tool integration.",
    tags: ["MCP", "Wellness", "Health Tech", "AI Integration"],
    language: "JavaScript",
    repo: "https://github.com/pranavsaji/breatheit-mcp",
    year: 2026,
  },

  // ===== Finance & Fintech AI =====
  {
    name: "FinRAG",
    slug: "finrag",
    category: "finance",
    tagline: "Retrieval-augmented AI for financial documents",
    description:
      "A financial RAG system that answers questions over filings, reports, and market documents with source-grounded citations, built for the accuracy and traceability finance workflows require.",
    tags: ["Finance", "RAG", "Document AI", "Vector Search", "LLM"],
    language: "Python",
    repo: "https://github.com/pranavsaji/FinRAG",
    featured: true,
    year: 2025,
  },
  {
    name: "Mitigating Banking Fraud",
    slug: "mitigating-banking-fraud",
    category: "finance",
    tagline: "ML fraud detection on imbalanced transaction data",
    description:
      "A machine-learning pipeline that detects fraudulent banking transactions on highly imbalanced data, using resampling and ensemble models to maximize recall without drowning analysts in false positives.",
    tags: ["Fraud Detection", "Imbalanced Data", "Classification", "Risk", "ML"],
    language: "Jupyter Notebook",
    repo: "https://github.com/pranavsaji/Mitigating-Banking-Fraud",
    year: 2023,
  },
  {
    name: "Stock Analyzer",
    slug: "stock-analyzer",
    category: "finance",
    tagline: "AI-assisted equity analysis",
    description:
      "A tool that analyzes stocks by combining market data with AI-generated summaries and signals, turning raw financials into readable insight.",
    tags: ["Finance", "Equity Analysis", "Market Data", "LLM"],
    language: "Python",
    repo: "https://github.com/pranavsaji/Stock-Analyzer",
    year: 2025,
  },
  {
    name: "Lending Club Case Study",
    slug: "lending-club-case-study",
    category: "finance",
    tagline: "Credit-risk EDA on consumer loans",
    description:
      "An exploratory data analysis of Lending Club loan data identifying the driving factors behind loan default, the kind of credit-risk analysis that underpins lending decisions.",
    tags: ["Credit Risk", "EDA", "Data Analysis", "Lending"],
    language: "Jupyter Notebook",
    repo: "https://github.com/pranavsaji/LendingClubCaseStudy",
    year: 2022,
  },
  {
    name: "Housing Price Prediction",
    slug: "housing-price-prediction",
    category: "finance",
    tagline: "Regression modeling for property valuation",
    description:
      "A regression model that predicts housing prices from property and market features, covering the full workflow from feature engineering to model evaluation.",
    tags: ["Regression", "Price Prediction", "Feature Engineering", "ML"],
    language: "Jupyter Notebook",
    repo: "https://github.com/pranavsaji/Housing-Price-Prediction",
    year: 2022,
  },

  // ===== Enterprise AI & Search =====
  {
    name: "Enterprise Knowledge Graph",
    slug: "enterprise-kg",
    category: "enterprise",
    tagline: "Knowledge graphs built over organizational data",
    description:
      "A builder that constructs an enterprise knowledge graph over an organization's data, connecting people, documents, and entities so AI systems can reason over relationships instead of isolated chunks.",
    tags: ["Knowledge Graph", "Enterprise AI", "GraphRAG", "Semantic Layer"],
    language: "Python",
    repo: "https://github.com/pranavsaji/enterprise-kg",
    featured: true,
    year: 2026,
  },
  {
    name: "Smart Search",
    slug: "smart-search",
    category: "enterprise",
    tagline: "Semantic search that understands intent",
    description:
      "An AI-powered semantic search application that retrieves by meaning rather than keywords, delivering relevant results across large document and product corpora.",
    tags: ["Semantic Search", "Embeddings", "Vector Search", "RAG"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/smart-search",
    year: 2026,
  },
  {
    name: "Azure OpenAI Chatbot",
    slug: "azure-openai-chatbot",
    category: "enterprise",
    tagline: "Enterprise chatbot on Azure OpenAI",
    description:
      "A production-oriented conversational assistant built on Azure OpenAI, demonstrating enterprise deployment patterns: managed keys, grounding, and controlled responses.",
    tags: ["Azure OpenAI", "Enterprise", "Chatbot", "Cloud"],
    language: "Python",
    repo: "https://github.com/pranavsaji/Azure-OpenAI-Chatbot",
    year: 2024,
  },
  {
    name: "Chat Assistant",
    slug: "chat-assistant",
    category: "enterprise",
    tagline: "LLM-powered conversational assistant",
    description:
      "A flexible LLM chat assistant scaffold with streaming responses and tool hooks, a clean foundation for domain-specific copilots.",
    tags: ["Chatbot", "LLM", "Conversational AI"],
    language: "Python",
    repo: "https://github.com/pranavsaji/chat-assistant",
    year: 2026,
  },
  {
    name: "E-commerce Chatbot",
    slug: "ecommerce-chatbot",
    category: "enterprise",
    tagline: "Shopping assistant for online storefronts",
    description:
      "A conversational commerce assistant that helps shoppers find products, answer questions, and complete purchases, lifting conversion through natural-language discovery.",
    tags: ["E-commerce", "Conversational AI", "Product Discovery", "LLM"],
    language: "Python",
    repo: "https://github.com/pranavsaji/E-commerce-chatbot",
    year: 2025,
  },
  {
    name: "Context Splitter",
    slug: "context-splitter",
    category: "enterprise",
    tagline: "Smart chunking for LLM pipelines",
    description:
      "A document and context splitter that chunks source material intelligently for LLM pipelines, preserving structure and semantics to improve retrieval quality.",
    tags: ["Chunking", "RAG", "Document Processing", "LLM Infrastructure"],
    language: "Python",
    repo: "https://github.com/pranavsaji/context-splitter",
    year: 2026,
  },
  {
    name: "SEO Tool",
    slug: "seo-tool",
    category: "enterprise",
    tagline: "AI-driven SEO analysis and optimization",
    description:
      "An AI SEO tool that audits pages, surfaces optimization opportunities, and generates recommendations to improve search visibility.",
    tags: ["SEO", "Content Optimization", "Marketing AI", "LLM"],
    language: "Python",
    repo: "https://github.com/pranavsaji/seo-tool",
    year: 2026,
  },
  {
    name: "Newsletter Platform",
    slug: "newsletter-platform",
    category: "enterprise",
    tagline: "AI-assisted authoring and delivery",
    description:
      "A newsletter platform that uses AI to draft, format, and personalize issues, then handles delivery, an end-to-end publishing workflow.",
    tags: ["Content Platform", "Personalization", "LLM", "Full-Stack"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/newsletter-platform",
    year: 2026,
  },

  // ===== Content & Media Generation =====
  {
    name: "Article Writer",
    slug: "article-writer",
    category: "content",
    tagline: "AI long-form content writer",
    description:
      "An AI article and content writer that researches a topic and produces structured, on-brand long-form drafts, built to scale content production without losing quality.",
    tags: ["Content Generation", "Copywriting", "LLM", "SEO"],
    language: "Python",
    repo: "https://github.com/pranavsaji/article-writer",
    year: 2026,
  },
  {
    name: "News2Social",
    slug: "news2social",
    category: "content",
    tagline: "Turn news articles into social posts",
    description:
      "A pipeline that ingests news articles and generates platform-tailored social-media posts, automating the news-to-distribution loop.",
    tags: ["Content Automation", "Social Media", "Summarization", "LLM"],
    language: "Python",
    repo: "https://github.com/pranavsaji/news2social",
    year: 2026,
  },
  {
    name: "Video Creator",
    slug: "video-creator",
    category: "content",
    tagline: "AI video creation pipeline",
    description:
      "An AI video creation pipeline that assembles scripts, voiceover, and visuals into finished videos, compressing production into an automated workflow.",
    tags: ["Video Generation", "Multimodal AI", "Media Pipeline", "TTS"],
    language: "Python",
    repo: "https://github.com/pranavsaji/video-creator",
    year: 2026,
  },
  {
    name: "Translate Video",
    slug: "translate-video",
    category: "content",
    tagline: "AI video translation and dubbing",
    description:
      "A tool that translates and re-voices video into other languages, combining transcription, translation, and speech synthesis to localize content automatically.",
    tags: ["Video Translation", "Dubbing", "Speech AI", "Localization"],
    language: "Python",
    repo: "https://github.com/pranavsaji/translate_video",
    year: 2025,
  },
  {
    name: "EchoScribe",
    slug: "echoscribe",
    category: "content",
    tagline: "AI transcription and note-taking",
    description:
      "An AI transcription tool that turns speech and audio into accurate, structured text and notes, built for meetings, interviews, and research.",
    tags: ["Speech-to-Text", "Transcription", "Whisper", "Audio AI"],
    language: "Python",
    repo: "https://github.com/pranavsaji/EchoScribe",
    year: 2025,
  },
  {
    name: "Research Paper Helper",
    slug: "research-paper-helper",
    category: "content",
    tagline: "AI assistant for reading research papers",
    description:
      "An assistant that reads, summarizes, and answers questions about academic papers, helping researchers digest dense literature faster.",
    tags: ["Research", "Summarization", "Document AI", "LLM"],
    language: "TeX",
    repo: "https://github.com/pranavsaji/research-paper-helper",
    year: 2026,
  },
  {
    name: "Trustworthy Study Search",
    slug: "trustworthy-study-search",
    category: "content",
    tagline: "Credibility-ranked academic and video search",
    description:
      "A study-focused search tool that surfaces academic papers and educational videos with previews, ranking results for trustworthiness so learners and researchers start from credible sources.",
    tags: ["Academic Search", "Information Retrieval", "EdTech", "Research"],
    language: "Python",
    repo: "https://github.com/pranavsaji/Trustworthy-Study-Search",
    year: 2025,
  },
  {
    name: "Video Editor",
    slug: "video-editor",
    category: "content",
    tagline: "Programmatic video editing in Python",
    description:
      "A Python video-editing utility that trims, processes, and transforms video assets programmatically, automating the repetitive cutting and conversion steps of a media pipeline.",
    tags: ["Video Processing", "Media Pipeline", "Automation", "Python"],
    language: "Python",
    repo: "https://github.com/pranavsaji/video-editor",
    year: 2026,
  },
  {
    name: "YouTube Downloader",
    slug: "youtube-downloader",
    category: "content",
    tagline: "Video and audio download utility",
    description:
      "A utility for downloading YouTube video and audio content for offline processing, a practical building block that feeds the video translation and editing pipelines.",
    tags: ["Media Tooling", "Video", "Audio", "Utilities"],
    language: "Python",
    repo: "https://github.com/pranavsaji/youtube-downloader",
    year: 2026,
  },

  // ===== Developer & Productivity Tools =====
  {
    name: "Prompt Builder",
    slug: "prompt-builder",
    category: "devtools",
    tagline: "Interactive prompt-engineering workbench",
    description:
      "An interactive builder for crafting, testing, and refining prompts, giving teams a structured way to engineer and version their prompts.",
    tags: ["Prompt Engineering", "Developer Tools", "LLM", "Productivity"],
    language: "Python",
    repo: "https://github.com/pranavsaji/prompt-builder",
    year: 2026,
  },
  {
    name: "Code Explainer",
    slug: "code-explainer",
    category: "devtools",
    tagline: "AI that explains unfamiliar code",
    description:
      "A tool that reads source code and produces clear, human explanations of what it does and why, accelerating onboarding and code comprehension.",
    tags: ["Developer Tools", "Code Understanding", "LLM", "DX"],
    language: "Python",
    repo: "https://github.com/pranavsaji/code-explainer",
    year: 2025,
  },
  {
    name: "Text to CSV",
    slug: "text-to-csv",
    category: "devtools",
    tagline: "Turn unstructured text into structured data",
    description:
      "An LLM-powered converter that extracts structured CSV from messy, unstructured text, a practical bridge from documents to databases.",
    tags: ["Data Extraction", "Structured Output", "ETL", "LLM"],
    language: "Python",
    repo: "https://github.com/pranavsaji/text-to-csv",
    year: 2026,
  },
  {
    name: "Idea Generator",
    slug: "idea-generator",
    category: "devtools",
    tagline: "AI brainstorming partner",
    description:
      "An AI idea-generation tool that expands a seed prompt into a diverse set of concepts, a fast brainstorming partner for product and content teams.",
    tags: ["Ideation", "Creativity", "LLM", "Product"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/idea-generator",
    year: 2026,
  },
  {
    name: "Page Summarizer & QA Extension",
    slug: "page-summarizer-qa-extension",
    category: "devtools",
    tagline: "Browser extension for instant page Q&A",
    description:
      "A browser extension that summarizes any web page and answers questions about it in place, bringing an LLM copilot to the reading experience.",
    tags: ["Browser Extension", "Summarization", "Q&A", "Productivity"],
    language: "JavaScript",
    repo: "https://github.com/pranavsaji/page-summarizer-QA-extension",
    year: 2025,
  },
  {
    name: "IntelliApply Extension",
    slug: "intelliapply-extension",
    category: "devtools",
    tagline: "Intelligent job-application autofill",
    description:
      "A browser extension that intelligently autofills job applications from a candidate profile, eliminating the repetitive data entry of the job hunt.",
    tags: ["Browser Extension", "Automation", "Autofill", "Productivity"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/intelliapply-extension",
    year: 2026,
  },
  {
    name: "JobFusion AI",
    slug: "jobfusion-ai",
    category: "devtools",
    tagline: "AI job-search and application assistant",
    description:
      "An AI assistant that streamlines the whole job search, matching roles, tailoring materials, and tracking applications in one place.",
    tags: ["Job Search", "Career Tech", "LLM", "Automation"],
    language: "Python",
    repo: "https://github.com/pranavsaji/jobfusion-ai",
    year: 2026,
  },
  {
    name: "Prospector",
    slug: "prospector",
    category: "devtools",
    tagline: "AI sales-prospecting assistant",
    description:
      "An AI sales-prospecting assistant that researches leads and drafts personalized outreach, helping sales teams find and engage the right accounts faster.",
    tags: ["Sales", "Prospecting", "Outreach", "LLM"],
    language: "Python",
    repo: "https://github.com/pranavsaji/prospector",
    year: 2026,
  },
  {
    name: "AutoApply Pro",
    slug: "autoapply-pro",
    category: "devtools",
    tagline: "Automated job-application workflows",
    description:
      "An automation assistant that streamlines job-application workflows end to end, handling the repetitive fill-and-submit cycle so candidates can spend their time on the roles that matter.",
    tags: ["Automation", "Job Search", "Career Tech", "Productivity"],
    language: "Python",
    repo: "https://github.com/pranavsaji/autoapply-pro",
    year: 2025,
  },
  {
    name: "Project Builder",
    slug: "project-builder",
    category: "devtools",
    tagline: "AI project scaffolding and code generation",
    description:
      "A scaffolding utility that generates project structures and boilerplate with AI assistance, taking a developer from an idea to a runnable codebase skeleton in minutes.",
    tags: ["Scaffolding", "Code Generation", "Developer Tools", "LLM"],
    language: "Python",
    repo: "https://github.com/pranavsaji/Project-builder",
    year: 2025,
  },
  {
    name: "Mistral LLM Experiments",
    slug: "mistral-llm-experiments",
    category: "devtools",
    tagline: "Hands-on experiments with open-weight Mistral models",
    description:
      "Notebook experiments with Mistral large language models, covering inference, prompting, and evaluation of open-weight models as practical alternatives to closed APIs.",
    tags: ["Open-Source LLMs", "Mistral", "Model Evaluation", "Notebooks"],
    language: "Jupyter Notebook",
    repo: "https://github.com/pranavsaji/Mistral_LLM",
    year: 2024,
  },

  // ===== Applied ML & Consumer Apps =====
  {
    name: "Advanced Time Series Analysis",
    slug: "advanced-time-series-analysis",
    category: "applied-ml",
    tagline: "Forecasting repository activity with LSTM & Prophet",
    description:
      "A time-series forecasting system that predicts repository activity and trends using TensorFlow/Keras LSTM networks alongside Facebook Prophet and StatsModels, benchmarking classical and deep-learning forecasters.",
    tags: ["Time Series", "Forecasting", "LSTM", "Prophet", "TensorFlow"],
    language: "Python",
    repo: "https://github.com/pranavsaji/Advanced-Time-Series-Analysis-for-Repository-Management-",
    year: 2024,
  },
  {
    name: "Handwritten Text Recognition",
    slug: "handwritten-text-recognition",
    category: "applied-ml",
    tagline: "Deep-learning OCR for handwriting",
    description:
      "A deep-learning model that recognizes handwritten text from images, applying computer vision and sequence modeling to the classic OCR challenge.",
    tags: ["Computer Vision", "OCR", "Deep Learning", "CNN"],
    language: "Jupyter Notebook",
    repo: "https://github.com/pranavsaji/Handwritten_text_recognition",
    year: 2024,
  },
  {
    name: "Social Network & Happiness Analysis",
    slug: "social-network-happiness-analysis",
    category: "applied-ml",
    tagline: "Graph analytics on social and well-being data",
    description:
      "An online social-network analysis project that studies world-happiness data through graph analytics and community detection, extracting insight from network structure.",
    tags: ["Network Analysis", "Graph Analytics", "Data Science", "NetworkX"],
    language: "Jupyter Notebook",
    repo: "https://github.com/pranavsaji/Online-Social-Network-Analysis--World-Happiness-Analysis-Project",
    year: 2024,
  },
  {
    name: "SF Event Finder",
    slug: "event-finder",
    category: "applied-ml",
    tagline: "Live app for discovering San Francisco events",
    description:
      "A deployed web app that surfaces and recommends San Francisco events, pairing a clean product experience with AI-assisted discovery.",
    tags: ["Full-Stack", "Recommendations", "Consumer App", "Live"],
    language: "Python",
    repo: "https://github.com/pranavsaji/Event-finder",
    demo: "https://sf-events-wine.vercel.app",
    featured: true,
    year: 2026,
  },
  {
    name: "Job Finder",
    slug: "job-finder",
    category: "applied-ml",
    tagline: "Live job-discovery web app",
    description:
      "A deployed job-discovery application that helps users search and filter opportunities through a fast, modern interface.",
    tags: ["Full-Stack", "Job Search", "Consumer App", "Live"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/Job-finder",
    demo: "https://job-finder-two-eta.vercel.app",
    year: 2026,
  },
  {
    name: "Restaurant Finder",
    slug: "restaurant-finder",
    category: "applied-ml",
    tagline: "Restaurant discovery app",
    description:
      "A restaurant-discovery app that helps users find places to eat with smart filtering and a clean, responsive interface.",
    tags: ["Full-Stack", "Discovery", "Consumer App"],
    language: "TypeScript",
    repo: "https://github.com/pranavsaji/restaurant-finder",
    year: 2026,
  },
  {
    name: "Movie Finder",
    slug: "movie-finder",
    category: "applied-ml",
    tagline: "AI movie recommendation app",
    description:
      "A movie-discovery app that recommends films based on user preferences, combining a content catalog with AI-driven suggestions.",
    tags: ["Recommendations", "Consumer App", "ML"],
    language: "Python",
    repo: "https://github.com/pranavsaji/movie-finder",
    year: 2025,
  },
  {
    name: "Flairlabs GenAI Real Estate",
    slug: "flairlabs-genai-real-estate",
    category: "applied-ml",
    tagline: "Natural-language property search platform",
    description:
      "A generative-AI real estate platform supporting natural-language property search and matching, letting buyers describe the home they want instead of wrestling with filter checkboxes.",
    tags: ["Real Estate", "GenAI", "Semantic Search", "Property Matching"],
    language: "Python",
    repo: "https://github.com/pranavsaji/Flairlabs",
    year: 2024,
  },
  {
    name: "Real Estate Analytics (Streamlit)",
    slug: "real-estate-streamlit",
    category: "applied-ml",
    tagline: "Interactive property search and analysis",
    description:
      "A Streamlit application for interactive real-estate search and analysis, pairing property data with fast, explorable dashboards for demos and decision support.",
    tags: ["Real Estate", "Streamlit", "Data Apps", "Analytics"],
    language: "Python",
    repo: "https://github.com/pranavsaji/real_estate_streamlit",
    year: 2024,
  },
  {
    name: "Real Estate Web App",
    slug: "real-estate-app",
    category: "applied-ml",
    tagline: "Web-based property browsing",
    description:
      "A lightweight web application for browsing and discovering property listings, an early full-stack take on the real-estate discovery experience.",
    tags: ["Real Estate", "Web App", "Front-End"],
    language: "HTML",
    repo: "https://github.com/pranavsaji/real_estate_app",
    year: 2024,
  },
  {
    name: "Smart Educational Platform",
    slug: "smart-educational-platform",
    category: "applied-ml",
    tagline: "AI-supported learning platform prototype",
    description:
      "An education-technology platform prototype supporting learning workflows, student support, and course experiences, exploring how AI can personalize the classroom.",
    tags: ["EdTech", "Learning Platform", "AI in Education", "Full-Stack"],
    language: "Full-Stack",
    repo: "https://github.com/pranavsaji/Smart-Educational-Platform",
    year: 2026,
  },
  {
    name: "Bike Sharing Demand Analysis",
    slug: "bike-sharing-demand-analysis",
    category: "applied-ml",
    tagline: "Regression modeling of bike-share ridership",
    description:
      "A machine-learning analysis of bike-sharing demand, modeling how weather, season, and time of day drive ridership so operators can plan capacity ahead of the curve.",
    tags: ["Regression", "Demand Forecasting", "Data Science", "ML"],
    language: "Jupyter Notebook",
    repo: "https://github.com/pranavsaji/Bike-sharing",
    year: 2022,
  },

  // ===== Systems & Databases =====
  {
    name: "B+ Tree Index",
    slug: "b-plus-tree-index",
    category: "systems",
    tagline: "Disk-based B+ tree index in C",
    description:
      "A disk-based B+ tree index implemented from scratch in C, supporting ordered key storage, search, insertion, and deletion, the same data structure that powers real database indexes.",
    tags: ["B+ Tree", "Indexing", "Database Internals", "C"],
    language: "C",
    repo: "https://github.com/pranavsaji/B--Tree-Index---Advanced-Database",
    year: 2024,
  },
  {
    name: "Database Storage Manager",
    slug: "database-storage-manager",
    category: "systems",
    tagline: "Page-level file storage engine in C",
    description:
      "A database storage manager handling file and page-level operations, reading, writing, and appending fixed-size pages on disk, the lowest layer of a database engine built by hand.",
    tags: ["Storage Engine", "File I/O", "Database Internals", "C"],
    language: "C",
    repo: "https://github.com/pranavsaji/Storage-Manager---Advanced-Database",
    year: 2024,
  },
  {
    name: "Database Buffer Manager",
    slug: "database-buffer-manager",
    category: "systems",
    tagline: "Buffer pool with page-replacement strategies",
    description:
      "A buffer manager that caches disk pages in memory frames, managing reads, writes, dirty-page flushing, and replacement policies to minimize disk I/O, the performance heart of a database engine.",
    tags: ["Buffer Pool", "Caching", "Page Replacement", "C"],
    language: "C",
    repo: "https://github.com/pranavsaji/Buffer-manager---Advanced-database",
    year: 2024,
  },
  {
    name: "Database Record Manager",
    slug: "database-record-manager",
    category: "systems",
    tagline: "Table and record operations over paged storage",
    description:
      "A record manager supporting record navigation, insertion, deletion, and table scans over paged storage, built on the storage and buffer layers to complete a working mini database stack.",
    tags: ["Record Management", "Table Scans", "Database Internals", "C"],
    language: "C",
    repo: "https://github.com/pranavsaji/Record-manager---Advanced-Database",
    year: 2024,
  },
];

// ============================================================================
// Symosis Security Suite
// Production and production-oriented platforms designed and built single-handedly
// by Pranav Saji as Head of AI Security at Symosis Security (Nov 2025 - Jun 2026).
// Most are proprietary client work; a few ship as public repos.
// ============================================================================

export const symosisGroups = [
  {
    slug: "ai-sec-gov",
    name: "AI Security & Governance",
    tagline:
      "Securing AI agents, non-human identities, and the LLM tool layer across multi-cloud enterprises.",
    accent: "red",
  },
  {
    slug: "sspm",
    name: "SSPM & SaaS Integration",
    tagline:
      "SaaS Security Posture Management platforms and production data-ingestion connectors.",
    accent: "blue",
  },
  {
    slug: "grc",
    name: "GRC & Compliance Automation",
    tagline:
      "AI systems that automate gap analysis, evidence reconciliation, and remediation across regulatory frameworks.",
    accent: "amber",
  },
  {
    slug: "rag",
    name: "Governed RAG & Knowledge",
    tagline:
      "Auditable, access-controlled retrieval platforms for enterprise and public-sector knowledge.",
    accent: "violet",
  },
  {
    slug: "mssp",
    name: "MSSP & SOC Automation",
    tagline: "Incident orchestration and detection tooling for managed security operations.",
    accent: "cyan",
  },
  {
    slug: "govcon",
    name: "Government Contracting",
    tagline: "Federated data tooling for public-sector opportunity discovery.",
    accent: "emerald",
  },
];

export const symosisProjects = [
  // ===== AI Security & Governance =====
  {
    name: "Symosis Iris",
    codename: "AI-Agent Security & Governance",
    slug: "symosis-iris",
    group: "ai-sec-gov",
    tagline: "Multi-cloud AI-agent & non-human-identity discovery",
    description:
      "Deployed inside the client's own cloud, Iris discovers every AI agent and non-human identity across AWS, Azure, and GCP, maps them into a Neo4j relationship graph, hardens MCP servers, baselines behavior, and right-sizes permissions. No data leaves the environment.",
    stack: ["Python", "Neo4j", "Open Policy Agent (Rego)", "boto3 / Azure / GCP SDKs", "scikit-learn"],
    highlight: "Over 40% least-privilege scope reduction with zero production breakage",
    frameworks: ["NIST AI RMF", "MITRE ATLAS", "OWASP LLM Top 10", "EU AI Act"],
    proprietary: true,
    featured: true,
  },
  {
    name: "Symosis ARGUS",
    codename: "AI Governance Framework",
    slug: "symosis-argus",
    group: "ai-sec-gov",
    tagline: "Shadow-AI discovery & EU AI Act governance",
    description:
      "An audit-ready AI governance system that discovers shadow AI across the identity plane, classifies every tool by regulatory risk tier, maps 57 controls to EU AI Act, NIST AI RMF, and ISO 42001, and enforces policy through the client's existing IAM and CASB stack.",
    stack: ["Python", "SQLite", "Okta / Entra APIs", "Netskope CASB", "OPA", "JWT-secured MCP"],
    highlight: "57 controls mapped in code; under 48-hour drift-to-ticket SLA",
    frameworks: ["EU AI Act", "NIST AI RMF", "ISO 42001"],
    proprietary: true,
    featured: true,
  },
  {
    name: "SYNAPSE",
    codename: "Secure AI Integration",
    slug: "synapse-secure-ai-integration",
    group: "ai-sec-gov",
    tagline: "Defense-in-depth for enterprise AI touch points",
    description:
      "A roughly 9,400-line security layer that sits between enterprise AI systems (M365 Copilot, GitHub Copilot, custom LLMs) and the business, deciding what gets through at every input, model call, output, access, and audit point.",
    stack: ["Python", "FastAPI", "MSAL / OIDC", "Semgrep", "CodeQL", "Gitleaks", "Pinecone / ChromaDB"],
    highlight: "Over 95% prompt-injection detection at under 0.5% false positives; 30-attack red-team suite",
    frameworks: ["OWASP LLM Top 10", "CIS Benchmarks"],
    proprietary: true,
    featured: true,
  },
  {
    name: "Symosis Prism",
    codename: "Agentic SOC & Custom Detection",
    slug: "symosis-prism",
    group: "ai-sec-gov",
    tagline: "AI investigation agents plus custom ML detection",
    description:
      "Layers LangGraph investigation agents and custom ML detection models on a client's existing SIEM or XDR to cut SOC alert noise, with human-in-the-loop on every consequential decision and a tamper-evident, hash-chained audit trail.",
    stack: ["Python", "XGBoost", "SHAP", "Optuna", "MLflow", "ONNX", "LangGraph", "Claude"],
    highlight: "70 to 90% SOC alert-noise reduction with hard model acceptance gates",
    frameworks: ["MITRE ATT&CK"],
    proprietary: true,
    featured: true,
  },
  {
    name: "AI-Powered Penetration Testing",
    codename: "Autonomous Pentest Platform",
    slug: "ai-powered-penetration-testing",
    group: "ai-sec-gov",
    tagline: "Claude as an autonomous pentest orchestrator",
    description:
      "An end-to-end autonomous penetration-testing platform where Claude reads methodology SOPs, chains 10-plus security tools, decides on findings, and generates professional PDF reports, with legal and scope guardrails the AI cannot bypass.",
    stack: ["Claude Sonnet", "Python", "nmap", "Nuclei", "Metasploit", "OWASP ZAP", "SQLmap", "React"],
    highlight: "HMAC-signed scope enforcement plus DB-trigger append-only audit the model cannot override",
    frameworks: ["OWASP", "MITRE ATT&CK"],
    proprietary: true,
  },
  {
    name: "AI Code Scanner",
    codename: "Software Composition Analysis",
    slug: "ai-code-scanner",
    group: "ai-sec-gov",
    tagline: "SCA scanning prioritized by real exploitability",
    description:
      "An enterprise Software Composition Analysis scanner that builds a dependency inventory, maps it against live CVEs, and prioritizes by actual exploitable risk rather than raw CVSS, proposing deterministic copy-pasteable fixes.",
    stack: ["Python", "FastAPI", "Anthropic (forced tool-use)", "OSV.dev", "EPSS", "CISA KEV", "SARIF"],
    highlight: "Composite risk = CVSS x EPSS x KEV x reachability x exposure; SARIF for GitHub Code Scanning",
    frameworks: ["OWASP", "CWE"],
    proprietary: true,
  },
  {
    name: "AgentGuard",
    codename: "Non-Human Identity Governance",
    slug: "agentguard",
    group: "ai-sec-gov",
    tagline: "Discover, risk-score & auto-rotate machine credentials",
    description:
      "A multi-tenant SaaS that discovers, risk-scores, and auto-rotates non-human credentials (API keys, service accounts, OAuth tokens, AI-agent creds) across AWS, Azure, GCP, and GitHub, without raw IAM data leaving the customer's VPC.",
    stack: ["Next.js 16", "FastAPI", "OPA / Rego", "PostgreSQL (RLS)", "ClickHouse", "EKS / Terraform / ArgoCD"],
    highlight: "Two-plane architecture with fail-closed, deterministic auto-rotation",
    frameworks: ["SOC 2", "NIST 800-53", "PCI DSS", "ISO 27001"],
    repo: "https://github.com/pranavsaji/agentguard",
    featured: true,
  },
  {
    name: "MCPGuard",
    codename: "MCP Server Security Scanner",
    slug: "mcpguard",
    group: "ai-sec-gov",
    tagline: "The 'npm audit' for Model Context Protocol servers",
    description:
      "A security scanner for MCP servers that statically and dynamically scans a config, manifest, or live connection and emits a graded, CI-gating report mapped to the OWASP LLM and Agentic Top 10, CWE, and MCP CVE classes.",
    stack: ["Python (zero-dependency core)", "Next.js 16", "Vitest", "MCP SDK"],
    highlight: "7 detection rules, ~98% test coverage, parity-tested TypeScript port, live MCP Registry",
    frameworks: ["OWASP LLM Top 10", "CWE"],
    repo: "https://github.com/pranavsaji/mcpguard",
    featured: true,
  },
  {
    name: "Zero-Day Sentinel",
    codename: "Zero-Day Intel & Auto-Remediation",
    slug: "zero-day-sentinel",
    group: "ai-sec-gov",
    tagline: "7-agent zero-day intelligence & remediation",
    description:
      "AI zero-day vulnerability intelligence combining live threat feeds, a 7-agent pipeline, and local system scanning to move teams from awareness to remediation in minutes, generating EDR threat-hunting queries and APT attributions.",
    stack: ["Python", "FastAPI", "OpenAI", "Next.js", "NVD / CISA KEV / ExploitDB", "SSE streaming"],
    highlight: "4,373 CVEs ingested; EDR queries for 7 platforms (FQL / KQL / EQL / AQL / CBQL); 40+ APT groups",
    frameworks: ["MITRE ATT&CK"],
    proprietary: true,
  },

  // ===== SSPM & SaaS Integration =====
  {
    name: "Symosis SSPM",
    codename: "SaaS Security Posture Management",
    slug: "symosis-sspm",
    group: "sspm",
    tagline: "Full-stack SSPM across 8 SaaS providers",
    description:
      "A full-stack SaaS Security Posture Management platform connecting 8 providers (Salesforce, Google Workspace, ServiceNow, Slack, Okta, Jira, Microsoft 365, GitHub), surfacing findings and orchestrating AI-driven remediation with human approval.",
    stack: ["React 19", "Express", "PostgreSQL", "GPT-4o / DeepSeek / Kimi", "Claude"],
    highlight: "8 integrations, natural-language-to-SQL, real Jira and ServiceNow ticketing",
    frameworks: ["SOC 2", "ISO 27001", "NIST CSF 2.0", "CIS v8"],
    proprietary: true,
  },
  {
    name: "SSPM Custom Integrations",
    codename: "LinkedIn InfoSec",
    slug: "sspm-custom-integrations",
    group: "sspm",
    tagline: "Production SaaS connectors into LinkedIn's data platform",
    description:
      "Config-driven ingestion connectors pulling user and security data from enterprise SaaS apps into LinkedIn's Enterprise Data Platform (Databricks) for SSPM, feeding Adaptive Shield. Real production enterprise contract work.",
    stack: ["Python", "Databricks", "Azure Key Vault", "OAuth2 / IMS", "LinkedIn CI/CD"],
    highlight: "8 production connectors, multi-region and multi-environment aware",
    frameworks: ["SSPM"],
    badge: "Production - LinkedIn InfoSec",
    proprietary: true,
  },
  {
    name: "SSPM Enterprise Platform",
    codename: "Multi-Tenant SSPM API",
    slug: "sspm-enterprise-platform",
    group: "sspm",
    tagline: "TypeScript / Fastify SSPM backend",
    description:
      "A production-oriented SSPM backend implementing a confidential Enterprise Platform PRD, with a multi-tenant API, AI-driven API-surface discovery, security classification, dashboards, AI chat, and ITSM sync.",
    stack: ["TypeScript", "Fastify 5", "PostgreSQL (RLS)", "RS256 JWT", "TOTP MFA", "Argon2"],
    highlight: "Row-level security plus DB-level append-only audit triggers; RS256 with refresh rotation",
    frameworks: ["SOC 2"],
    proprietary: true,
  },
  {
    name: "SaaS-Integrations Platform",
    codename: "Integration Monorepo",
    slug: "saas-integrations-platform",
    group: "sspm",
    tagline: "Config-driven enterprise integration platform",
    description:
      "An enterprise integration platform with secure connections, queued ingestion workers, tenant-isolated storage, a SQL workspace with natural-language querying, and an SSPM policy engine. Add a connector by dropping a YAML file.",
    stack: ["NestJS 11", "Next.js 16", "Prisma 7", "PostgreSQL", "BullMQ", "Redis", "OpenAI"],
    highlight: "7-role RBAC, YAML-config connectors with no code changes",
    frameworks: ["SSPM"],
    proprietary: true,
  },

  // ===== GRC & Compliance Automation =====
  {
    name: "Security-Mapper",
    codename: "Compliance Gap Platform",
    slug: "security-mapper",
    group: "grc",
    tagline: "Flagship compliance-gap SaaS, 268 commits",
    description:
      "An AI-powered multi-tenant compliance platform: upload standards and company docs, get parallel LLM-driven gap evaluation, POA&Ms, remediation roadmaps, and a compliance chatbot. The most production-hardened build in the suite.",
    stack: ["FastAPI", "PostgreSQL", "Redis / RQ", "OpenAI / LangChain / Claude Opus", "Azure AI Search"],
    highlight: "268 commits, hundreds of Azure blue/green deploys, OpenTelemetry and Prometheus observability",
    frameworks: ["NIST", "ISO 27001", "SOC 2", "CIS"],
    proprietary: true,
    featured: true,
  },
  {
    name: "EvidenceIQ",
    codename: "Evidence Reconciliation Engine",
    slug: "evidenceiq",
    group: "grc",
    tagline: "Policy-claim vs live-evidence reconciliation",
    description:
      "A multi-tenant SaaS that cross-references what security policy documents claim against what live APIs actually show, surfacing contradictions, risk-scoring them, and mapping them to compliance frameworks.",
    stack: ["FastAPI", "PostgreSQL", "Pinecone", "GPT-4o + Claude (dual-LLM)", "React"],
    highlight: "7-agent pipeline over 8 evidence providers with SSE live streaming and mid-run cancel",
    frameworks: ["NIST CSF", "SOC 2", "ISO 27001", "CIS"],
    proprietary: true,
  },
  {
    name: "AI Risk Finder",
    codename: "Automated Gap Analysis",
    slug: "ai-risk-finder",
    group: "grc",
    tagline: "Framework gap analysis with advanced RAG",
    description:
      "Upload policy and evidence docs, pick a framework, and get automated gap analysis with prioritized remediation via a 3-phase retrieval pipeline and a CMMI-anchored LLM evaluator.",
    stack: ["FastAPI", "Pinecone", "OpenAI embeddings", "Cohere reranking", "React", "Google OAuth"],
    highlight: "HyDE plus multi-query expansion plus Cohere reranking; live control-by-control feed",
    frameworks: ["NIST CSF 2.0", "ISO 27001", "SOC 2", "CIS v8"],
    proprietary: true,
  },
  {
    name: "POAM-Plus",
    codename: "AI Remediation Playbooks",
    slug: "poam-plus",
    group: "grc",
    tagline: "POA&M entries to platform-specific playbooks",
    description:
      "An AI SaaS that transforms vague Plan of Action & Milestones entries into platform-specific, step-by-step remediation playbooks for Azure, M365, Okta, AWS, GCP, ServiceNow, and on-prem.",
    stack: ["FastAPI", "PostgreSQL", "Redis / RQ", "Claude Sonnet + GPT-4o", "Pinecone", "Tavily"],
    highlight: "Self-healing multi-model fallback loop that never crashes; status state machine",
    frameworks: ["NIST 800-53", "FedRAMP", "CMMC", "ISO 27001", "SOC 2"],
    proprietary: true,
  },
  {
    name: "Vendor Risk Dossier Generator",
    codename: "Third-Party Risk",
    slug: "vendor-risk-dossier-generator",
    group: "grc",
    tagline: "Vendor risk dossiers from security artifacts",
    description:
      "An AI SaaS that generates comprehensive third-party vendor risk dossiers from uploaded artifacts (SOC 2, DPAs, questionnaires): exec summary, control coverage, gaps with severity, follow-up questions, and draft contract clauses.",
    stack: ["Next.js 14", "TypeScript", "PostgreSQL + Prisma + pgvector", "GPT-4o", "NextAuth"],
    highlight: "In-database pgvector RAG with a clean multi-tenant data model and PDF export",
    frameworks: ["NIST CSF", "ISO 27001", "SOC 2", "HIPAA"],
    proprietary: true,
  },
  {
    name: "Reconciliation Engine",
    codename: "3-Way Triangulation",
    slug: "reconciliation-engine",
    group: "grc",
    tagline: "Claims vs policy vs framework triangulation",
    description:
      "A compliance conflict engine that triangulates three sources of truth, what people claim, what policy docs say, and what a framework requires, to surface understated risk, overstated maturity, or missing documentation.",
    stack: ["FastAPI", "DeepSeek to Claude to GPT-4o chain", "React", "Vite"],
    highlight: "5-agent pipeline with 8-thread parallel LLM and 6 conflict types",
    frameworks: ["NIST CSF 2.0", "NIST 800-53", "ISO 27001"],
    proprietary: true,
  },
  {
    name: "Compliance Copilot",
    codename: "Deterministic Maturity Scorer",
    slug: "compliance-copilot",
    group: "grc",
    tagline: "Rule-based CMMI maturity scoring, no LLM",
    description:
      "An app that assesses security policy documents against NIST CSF v2.0, ISO 27001, and SOC 2 and computes CMMI-style maturity scores, deliberately deterministic and rule-based for cost and reproducibility. The judgment call to not use AI where it isn't needed.",
    stack: ["FastAPI", "pdfplumber", "Docker", "Azure App Service"],
    highlight: "Deterministic by design; pluggable mapper factory with evidence snippets",
    frameworks: ["NIST CSF 2.0", "ISO 27001", "SOC 2"],
    repo: "https://github.com/pranavsaji/compliance-copilot",
  },

  // ===== Governed RAG & Knowledge =====
  {
    name: "governed_rag_core",
    codename: "Governed, Pluggable RAG Platform",
    slug: "governed-rag-core",
    group: "rag",
    tagline: "Auditable RAG core with a governance lifecycle",
    description:
      "A reference implementation of a modular, governed, auditable RAG core with a formal draft to validate to propose to approve to publish artifact lifecycle and a full audit ledger. The most architecturally sophisticated project in the suite.",
    stack: ["FastAPI", "Next.js", "7 LLM providers", "8 vector stores", "LangChain / LangGraph / LlamaIndex / Haystack"],
    highlight: "~38 swappable plugins across 12 categories; provider-agnostic by design",
    frameworks: ["Governance lifecycle"],
    proprietary: true,
    featured: true,
  },
  {
    name: "GovAssist AI",
    codename: "Municipal RAG Assistant",
    slug: "govassist-ai",
    group: "rag",
    tagline: "Public-sector RAG across web, SMS & email",
    description:
      "A RAG chatbot for municipalities giving staff and residents accurate, source-cited answers grounded in the agency's own documents, 24/7 across web, email, and SMS, with SAML SSO and prompt-injection defense.",
    stack: ["FastAPI", "Claude Sonnet", "Weaviate", "local embeddings + reranker", "SAML / Azure AD", "Twilio / SendGrid"],
    highlight: "Targets under 3s p95, 94% self-service resolution, 5+ languages, 500+ concurrent users",
    frameworks: ["SAML 2.0"],
    proprietary: true,
  },

  // ===== MSSP & SOC Automation =====
  {
    name: "MSSP Hub",
    codename: "Incident Orchestration",
    slug: "mssp-hub",
    group: "mssp",
    tagline: "Normalize & route security incidents at scale",
    description:
      "A platform that ingests security incidents from multiple MSSP providers, normalizes them into one schema, applies automation rules, and fans out notifications across Slack, Email, Teams, Discord, and webhooks.",
    stack: ["Next.js 16", "NestJS 11", "Prisma 6", "PostgreSQL", "BullMQ", "Redis"],
    highlight: "6 provider adapters, 5 notification channels, incident dedupe with bidirectional sync",
    frameworks: ["MSSP"],
    proprietary: true,
  },

  // ===== Government Contracting =====
  {
    name: "RFP Bidder",
    codename: "Gov Opportunity Aggregator",
    slug: "rfp-bidder",
    group: "govcon",
    tagline: "Federated federal opportunity search",
    description:
      "A US government contract and grant opportunity aggregator that federates search across SAM.gov, Simpler Grants, Data.gov, FPDS, and Socrata into one searchable interface with caching and CSV export.",
    stack: ["FastAPI", "Next.js 16", "React 19", "SQLite cache"],
    highlight: "5 federated federal data sources with defensive JSON traversal and graceful source skipping",
    frameworks: ["GovCon"],
    proprietary: true,
  },
];

export const recognitions = [
  {
    title: "Top 5 AI/ML Writer",
    event: "HackerNoon",
    type: "WRITER",
    description:
      "Named one of HackerNoon's top five writers in Artificial Intelligence, ranked among thousands of contributors on one of the largest technology publications for software engineers and AI practitioners. Writing focused on AI agent security, MCP tool poisoning, and the emerging tool-layer attack surface.",
    link: "https://hackernoon.com/c/ai/writers",
    linkLabel: "View Top Writers",
  },
  {
    title: "Speaker",
    event: "OWASP Global AppSec USA 2026",
    type: "SPEAKER",
    description:
      "Accepted as a speaker at OWASP Global AppSec USA 2026 in San Francisco (November 2026), the flagship conference of the global application security community, presenting on AI agent security and the emerging tool-layer attack surface.",
    link: "https://owasp.glueup.com/event/owasp-global-appsec-usa-2026-167174/",
    linkLabel: "View Event",
  },
  {
    title: "Core Judge",
    event: "USAII Global Hackathon",
    type: "JUDGE",
    description:
      "Selected as a Core Judge for the USAII Global Hackathon - one of the premier global AI competitions, listed on the official judges roster. Evaluated cutting-edge AI innovations and projects from teams worldwide.",
    link: "https://usaii-global-ai-hackathon-2026.devpost.com/",
    linkLabel: "View Hackathon",
    secondaryLink: "https://aihackathon.usaii.org/content/docs/meet-the-judges.pdf",
    secondaryLinkLabel: "Meet the Judges (PDF)",
  },
  {
    title: "Speaker",
    event: "USAII Global Hackathon",
    type: "SPEAKER",
    description:
      "Featured speaker at the USAII Global Hackathon, sharing insights on Generative AI, AI security, and the future of AI-first product development to a global audience.",
    link: "https://aihackathon.usaii.org/global-ai-builder-series",
    linkLabel: "View Speaker Lineup",
  },
];
