// Structured data matching https://softobiz.com/ Services Hub & individual practice/service pages

export const SERVICE_PRACTICES = [
  {
    number: "01",
    title: "Artificial intelligence",
    slug: "enterprise-ai-services",
    link: "/enterprise-ai-services",
    tagline: "Strategy, build and operations.",
    description:
      "Move from isolated AI experiments to governed enterprise systems, agentic workflows, and monitored production platforms.",
    highlights: ["AI Strategy & Consulting", "Agentic AI", "Scaled GenAI Platforms"]
  },
  {
    number: "02",
    title: "Data and analytics",
    slug: "data-and-analytics",
    link: "/data-and-analytics",
    tagline: "Trusted data. Better decisions.",
    description:
      "Modernise data platforms, unify pipelines, govern quality, and deliver BI dashboards decision-makers actually trust.",
    highlights: ["Data & Cloud Transformation", "Infrastructure & Platforms", "BI & Visualization"]
  },
  {
    number: "03",
    title: "Cloud and platform engineering",
    slug: "service-cloud",
    link: "/service-cloud",
    tagline: "Modern platforms, built to run.",
    description:
      "Upgrade legacy applications, control cloud spend, strengthen DevSecOps, and build resilient platforms that scale under peak load.",
    highlights: ["Application Modernisation", "Cloud Optimisation", "DevSecOps"]
  },
  {
    number: "04",
    title: "Global capability centres",
    slug: "service-gcc",
    link: "/service-gcc",
    tagline: "Dedicated teams. Your roadmap.",
    description:
      "Build and run dedicated engineering squads embedded in your workflow—while you keep the roadmap, priorities, and IP.",
    highlights: ["Dedicated Delivery Pod", "Multi-Team Capability Centre", "Full Offshore Function"]
  }
];

export const ALL_SERVICE_GROUPS = [
  {
    practice: "Artificial Intelligence",
    practiceLink: "/enterprise-ai-services",
    items: [
      {
        title: "Enterprise AI Services",
        summary: "End-to-end governed AI delivery from readiness assessment to production operations.",
        link: "/enterprise-ai-services"
      },
      {
        title: "AI Strategy & Consulting",
        summary: "Priorities, maturity scoring, business case validation, and practical roadmaps.",
        link: "/ai-strategy-and-consulting"
      },
      {
        title: "Agentic AI",
        summary: "Multi-step AI agents connected to enterprise workflows with human sign-off gates.",
        link: "/agentic-ai"
      },
      {
        title: "Scaled GenAI & AI Platforms",
        summary: "Reusable retrieval, guardrail, observability, and model orchestration foundations.",
        link: "/scaled-genai-and-ai-platforms"
      },
      {
        title: "Applied AI Solutions",
        summary: "Production Generative AI solutions embedded inside daily customer and ops workflows.",
        link: "/generative-ai-solutions"
      },
      {
        title: "AI Managed Services",
        summary: "Ongoing model monitoring, drift detection, cost control, and SLA reliability.",
        link: "/ai-managed-services"
      },
      {
        title: "AI Upskilling & Training",
        summary: "Role-based hands-on enablement for engineering, product, and leadership teams.",
        link: "/ai-upskilling-and-training"
      },
      {
        title: "Computer Vision",
        summary: "Visual inspection, document intelligence, and real-time video analytics.",
        link: "/computer-vision"
      },
      {
        title: "AI Transformation",
        summary: "Enterprise-wide operating model, governance spine, and capability build-out.",
        link: "/ai-transformation"
      }
    ]
  },
  {
    practice: "Data and Analytics",
    practiceLink: "/data-and-analytics",
    items: [
      {
        title: "Data and Analytics Practice",
        summary: "Connect engineering, governance, and reporting around reliable business metrics.",
        link: "/data-and-analytics"
      },
      {
        title: "Data & Cloud Transformation",
        summary: "Migrate legacy warehouses and silos to modern cloud lakehouse architectures.",
        link: "/data-and-cloud-transformation"
      },
      {
        title: "Data & Analytics Services",
        summary: "Streaming pipelines, predictive analytics, and domain-aligned data products.",
        link: "/data-and-analytics-services"
      },
      {
        title: "Infrastructure & Platforms",
        summary: "Governed, observable data foundations built on Databricks, Snowflake, Azure, or AWS.",
        link: "/infrastructure-and-platforms"
      },
      {
        title: "BI & Visualization",
        summary: "Executive decisioning dashboards with single-source metric definitions.",
        link: "/bi-and-visualization"
      }
    ]
  },
  {
    practice: "Cloud & Platform Engineering",
    practiceLink: "/service-cloud",
    items: [
      {
        title: "Cloud & Platform Engineering",
        summary: "Resilient cloud architecture, platform modernisation, and predictable FinOps.",
        link: "/service-cloud"
      },
      {
        title: "Application Modernisation",
        summary: "Incremental re-architecture of monoliths into cloud-native, API-first services.",
        link: "/application-modernisation"
      },
      {
        title: "Cloud Optimisation",
        summary: "Right-sizing compute, storage, and FinOps governance to eliminate wasted spend.",
        link: "/cloud-optimization"
      },
      {
        title: "IT Strategy & Enterprise Architecture",
        summary: "Target-state systems architecture, integration blueprints, and tech due diligence.",
        link: "/it-strategy-and-enterprise-architecture"
      },
      {
        title: "DevSecOps",
        summary: "Automated CI/CD pipelines, policy-as-code, security scanning, and zero-downtime releases.",
        link: "/devsecops"
      },
      {
        title: "Digital Transformation",
        summary: "Customer-facing products, legacy replacement, and operational digitisation.",
        link: "/digital-transformation"
      }
    ]
  },
  {
    practice: "Global Capability Centres (GCC)",
    practiceLink: "/service-gcc",
    items: [
      {
        title: "Explore GCC",
        summary: "Compare pod, capability centre, and full offshore engineering models.",
        link: "/service-gcc"
      },
      {
        title: "GCC Setup & Services",
        summary: "Launch a structured, IP-owned engineering hub in India in 90 days.",
        link: "/global-capability-centres"
      },
      {
        title: "Dedicated Delivery Pod",
        summary: "One cross-functional squad embedded directly with your engineering leads.",
        link: "/dedicated-delivery-pod"
      },
      {
        title: "Multi-Team Capability Centre",
        summary: "Multiple squads with shared architecture, QA, and platform foundations.",
        link: "/multi-team-capability-centre"
      },
      {
        title: "Full Offshore Function",
        summary: "Your managed engineering organisation across product, data, AI, and reliability.",
        link: "/full-offshore-function"
      }
    ]
  }
];

const createServiceConfig = (overrides) => ({
  eyebrow: "SERVICE PRACTICE",
  categoryLabel: "Services",
  titleAccent: "",
  primaryCta: { label: "Talk to an Expert", to: "/contact-us" },
  secondaryCta: { label: "Explore all services", to: "/all-services" },
  bullets: [
    "Direct access to senior architects and delivery engineers",
    "Reusable engineering foundations with human-in-the-loop verification",
    "Clear milestones and measurable business outcomes"
  ],
  capabilitiesTitle: "WHAT WE DO",
  capabilitiesHeading: "Core engineering capabilities built for production.",
  capabilities: [
    {
      number: "01",
      title: "Architecture & Discovery",
      description:
        "Assess current systems, constraints, and data readiness to define a practical, low-risk blueprint."
    },
    {
      number: "02",
      title: "Foundation Engineering",
      description:
        "Establish reusable security, observability, identity, and CI/CD guardrails from week one."
    },
    {
      number: "03",
      title: "Production Build & Integration",
      description:
        "Deliver working software integrated cleanly with your ERP, CRM, data estate, and identity providers."
    },
    {
      number: "04",
      title: "Independent Verification",
      description:
        "Automated testing, security checks, and human sign-off gates at every specification and release milestone."
    }
  ],
  stagesHeading: "HOW ENGAGEMENTS RUN",
  stages: [
    {
      phase: "WEEKS 1–2 · DISCOVER",
      title: "Scope & Architecture",
      detail: "Align business goals, technical constraints, data access, and acceptance criteria."
    },
    {
      phase: "WEEKS 3–6 · BUILD",
      title: "Iterative Delivery",
      detail: "Weekly working increments verified against tests, security scans, and performance budgets."
    },
    {
      phase: "ONGOING · OPERATE",
      title: "Production & Enablement",
      detail: "Run with clear SLOs, observability, and capability handover to your internal teams."
    }
  ],
  tableHeading: "OUTCOMES BY INDUSTRY",
  tableRows: [
    {
      col1: "Quick Service Restaurants",
      col2: "Voice ordering, kitchen throughput & loyalty analytics",
      col3: "Higher order accuracy at peak hours"
    },
    {
      col1: "Retail & Distribution",
      col2: "Semantic search, pricing & omnichannel inventory sync",
      col3: "400K+ SKUs unified & searchable"
    },
    {
      col1: "Healthcare",
      col2: "Zero-downtime care platform migrations & document AI",
      col3: "600K+ records migrated seamlessly"
    },
    {
      col1: "Automotive & Auctions",
      col2: "High-concurrency bidding & automated workflow engines",
      col3: "300% lift in digital conversions"
    }
  ],
  proofSlug: "pickles-auctions-growth-and-engagement",
  relatedLinks: [
    { label: "AI Strategy & Consulting", to: "/ai-strategy-and-consulting" },
    { label: "Greenlight Governance", to: "/ai-greenlight" },
    { label: "Global Capability Centres", to: "/service-gcc" }
  ],
  faqs: [
    {
      question: "How quickly can a new engagement start?",
      answer:
        "Discovery workshops typically begin within 5–10 business days, followed by scoped delivery sprints or a dedicated pod."
    },
    {
      question: "How do you work alongside our internal engineering teams?",
      answer:
        "We operate inside your repositories, CI/CD pipelines, and issue trackers as one connected team—never behind a black-box vendor wall."
    },
    {
      question: "Who retains intellectual property and source code?",
      answer:
        "You retain 100% ownership of all source code, architectures, models, and documentation produced during the engagement."
    }
  ],
  ...overrides
});

export const SERVICE_PAGES_BY_SLUG = {
  "enterprise-ai-services": createServiceConfig({
    eyebrow: "ARTIFICIAL INTELLIGENCE",
    title: "Enterprise AI.",
    titleAccent: "Built for production, not demos.",
    description:
      "Turn high-value AI use cases into governed systems your teams rely on every day—backed by trusted data, independent verification, and measurable ROI.",
    primaryCta: { label: "Book an AI readiness conversation", to: "/ai-readiness-assessment" },
    secondaryCta: { label: "Take readiness scorecard", to: "/insights/agentic-ai-readiness-scorecard" },
    bullets: [
      "Governed GenAI and Agentic AI connected to your systems of record",
      "Built-in evaluation suites, audit trails, and human sign-off gates",
      "Reusable foundations via Softobiz Greenlight"
    ],
    capabilitiesHeading: "Six capabilities from strategy to managed AI operations.",
    capabilities: [
      {
        number: "01",
        title: "AI Strategy & Consulting",
        description: "Assess maturity across 7 dimensions and prioritise use cases with clear business economics."
      },
      {
        number: "02",
        title: "Agentic AI Systems",
        description: "Design multi-step agents that plan, call tools, and pause for human approval on high-risk actions."
      },
      {
        number: "03",
        title: "Scaled GenAI Platforms",
        description: "Shared enterprise retrieval, model routing, PII redaction, and cost observability."
      },
      {
        number: "04",
        title: "Applied AI Solutions",
        description: "Document intelligence, copilots, customer support triage, and decision assistants."
      },
      {
        number: "05",
        title: "AI Managed Services",
        description: "24/7 monitoring for accuracy drift, latency, prompt regressions, and token spend."
      },
      {
        number: "06",
        title: "AI Upskilling & Training",
        description: "Hands-on engineering and product playbooks so your internal teams own the stack."
      }
    ],
    relatedLinks: [
      { label: "AI Strategy & Consulting", to: "/ai-strategy-and-consulting" },
      { label: "Agentic AI", to: "/agentic-ai" },
      { label: "Intelligent Enterprise (Greenlight)", to: "/greenlight-enterprise" }
    ]
  }),

  "ai-strategy-and-consulting": createServiceConfig({
    eyebrow: "AI STRATEGY & CONSULTING",
    title: "Prioritise the AI work",
    titleAccent: "that actually moves the P&L.",
    description:
      "Replace scattered pilots with a scored use-case portfolio, clear data readiness requirements, governance guardrails, and an executable delivery roadmap.",
    primaryCta: { label: "Start AI Readiness Assessment", to: "/ai-readiness-assessment" },
    secondaryCta: { label: "Take 3-min Scorecard", to: "/insights/agentic-ai-readiness-scorecard" },
    capabilitiesHeading: "What we deliver in AI Strategy & Consulting.",
    capabilities: [
      { number: "01", title: "Maturity Assessment", description: "Score data, infrastructure, security, talent, and governance readiness across 7 dimensions." },
      { number: "02", title: "Use-Case Discovery", description: "Identify and rank high-ROI workflows across operations, customer service, and engineering." },
      { number: "03", title: "Buy vs Build Analysis", description: "Evaluate SaaS tooling, foundational models, and custom agentic builds objectively." },
      { number: "04", title: "Architecture Blueprint", description: "Define model hosting, vector stores, identity boundaries, and evaluation pipelines." },
      { number: "05", title: "Business Case & FinOps", description: "Model inference costs, integration effort, and realistic payback timelines." },
      { number: "06", title: "AI Governance Framework", description: "Establish human sign-off gates, audit logging, and risk classification." }
    ]
  }),

  "agentic-ai": createServiceConfig({
    eyebrow: "AGENTIC AI",
    title: "Autonomous agents",
    titleAccent: "with human greenlight.",
    description:
      "Build multi-step AI agents that execute operational work across ERPs, CRMs, and support queues—while enforcing deterministic checks and human approval where stakes are high.",
    primaryCta: { label: "Explore Agentic Operations", to: "/greenlight-operations" },
    secondaryCta: { label: "GenAI Prototype in 30 Days", to: "/genai-prototype-in-30-days" }
  }),

  "scaled-genai-and-ai-platforms": createServiceConfig({
    eyebrow: "SCALED GENAI & AI PLATFORMS",
    title: "One reusable AI foundation",
    titleAccent: "for every product team.",
    description:
      "Stop rebuilding RAG pipelines, guardrails, and evals for every squad. Launch a central, governed GenAI platform with shared connectors, observability, and cost controls."
  }),

  "generative-ai-solutions": createServiceConfig({
    eyebrow: "APPLIED AI SOLUTIONS",
    title: "Applied Generative AI",
    titleAccent: "embedded in daily workflows.",
    description:
      "Custom enterprise assistants, contract intelligence, automated quoting, and knowledge search wired cleanly into your existing software and permissions."
  }),

  "ai-managed-services": createServiceConfig({
    eyebrow: "AI MANAGED SERVICES",
    title: "Keep production AI",
    titleAccent: "accurate, safe, and cost-predictable.",
    description:
      "Continuous evaluation suites, drift monitoring, prompt regression testing, model upgrades, and FinOps optimisation for live enterprise AI workloads."
  }),

  "ai-upskilling-and-training": createServiceConfig({
    eyebrow: "AI UPSKILLING & TRAINING",
    title: "Build lasting AI capability",
    titleAccent: "inside your own teams.",
    description:
      "Practical, codebase-grounded workshops for engineers, architects, and business leaders on AI-DLC, agentic workflows, and safe AI verification."
  }),

  "computer-vision": createServiceConfig({
    eyebrow: "COMPUTER VISION",
    title: "Visual intelligence",
    titleAccent: "at operational speed.",
    description:
      "Automated inspection, OCR/document extraction, fleet & yard monitoring, and retail shelf analytics integrated directly with enterprise alerting."
  }),

  "ai-transformation": createServiceConfig({
    eyebrow: "AI TRANSFORMATION",
    title: "Transform delivery and operations",
    titleAccent: "with governed AI.",
    description:
      "End-to-end transformation combining strategy, platform engineering, Greenlight governance, and dedicated capability teams."
  }),

  "data-and-analytics": createServiceConfig({
    eyebrow: "DATA AND ANALYTICS",
    title: "Trusted data.",
    titleAccent: "Better decisions.",
    description:
      "Unify fragmented databases into governed cloud data platforms, automated pipelines, and clear BI reporting that leaders and AI agents can rely on.",
    primaryCta: { label: "Discuss your data platform", to: "/contact-us" },
    secondaryCta: { label: "Explore Cloud Engineering", to: "/service-cloud" },
    proofSlug: "eden-health-telehealth-migration",
    relatedLinks: [
      { label: "Data & Cloud Transformation", to: "/data-and-cloud-transformation" },
      { label: "Infrastructure & Platforms", to: "/infrastructure-and-platforms" },
      { label: "BI & Visualization", to: "/bi-and-visualization" }
    ]
  }),

  "data-and-cloud-transformation": createServiceConfig({
    eyebrow: "DATA & CLOUD TRANSFORMATION",
    title: "Modernise your data estate",
    titleAccent: "without disrupting operations.",
    description:
      "Phased migration from legacy on-prem warehouses and silos into scalable cloud lakehouses with validated data parity.",
    proofSlug: "eden-health-telehealth-migration"
  }),

  "data-and-analytics-services": createServiceConfig({
    eyebrow: "DATA & ANALYTICS SERVICES",
    title: "Turn raw operational events",
    titleAccent: "into reliable insights.",
    description:
      "Streaming ingestion, data modelling, predictive analytics, and self-serve semantic layers tailored to how your business operates."
  }),

  "infrastructure-and-platforms": createServiceConfig({
    eyebrow: "INFRASTRUCTURE & PLATFORMS",
    title: "Governed data platforms",
    titleAccent: "built for AI and scale.",
    description:
      "Production lakehouse architecture, lineage, role-based access control, and automated data quality checks across Databricks, Azure, AWS, and GCP."
  }),

  "bi-and-visualization": createServiceConfig({
    eyebrow: "BI & VISUALIZATION",
    title: "Clear reporting and dashboards",
    titleAccent: "with one version of truth.",
    description:
      "Executive and operational dashboards in Power BI, Looker, and custom React interfaces backed by governed metric definitions."
  }),

  "service-cloud": createServiceConfig({
    eyebrow: "CLOUD AND PLATFORM ENGINEERING",
    title: "Modern platforms,",
    titleAccent: "built to run under peak load.",
    description:
      "Upgrade legacy applications, control cloud spend, and embed automated DevSecOps so your engineering teams ship faster with zero-downtime reliability.",
    primaryCta: { label: "Plan platform modernisation", to: "/contact-us" },
    secondaryCta: { label: "Explore How We Deliver", to: "/how-we-deliver" },
    stagesHeading: "FOUR-STAGE CLOUD MATURITY LADDER",
    stages: [
      { phase: "STAGE 01", title: "Lift-and-shift & Stabilise", detail: "Baseline reliability, backups, and security posture." },
      { phase: "STAGE 02", title: "Containerise & Automate", detail: "CI/CD, Infrastructure as Code, and observability." },
      { phase: "STAGE 03", title: "Re-architect & Optimise", detail: "Event-driven APIs, FinOps governance, and auto-scaling." }
    ],
    relatedLinks: [
      { label: "Application Modernisation", to: "/application-modernisation" },
      { label: "Cloud Optimisation", to: "/cloud-optimization" },
      { label: "DevSecOps", to: "/devsecops" }
    ]
  }),

  "application-modernisation": createServiceConfig({
    eyebrow: "APPLICATION MODERNISATION",
    title: "Upgrade legacy systems",
    titleAccent: "without stopping the business.",
    description:
      "Strangler-fig refactoring, API extraction, database migrations, and modern React/cloud frontends delivered safely in phased releases."
  }),

  "cloud-optimization": createServiceConfig({
    eyebrow: "CLOUD OPTIMISATION",
    title: "Control cloud costs",
    titleAccent: "while improving performance.",
    description:
      "FinOps audits, workload right-sizing, autoscaling tuning, and architectural waste elimination across AWS, Azure, and Google Cloud."
  }),

  "it-strategy-and-enterprise-architecture": createServiceConfig({
    eyebrow: "IT STRATEGY & ENTERPRISE ARCHITECTURE",
    title: "Clear system architecture",
    titleAccent: "for multi-year growth.",
    description:
      "Pragmatic enterprise architecture, integration roadmaps, and build-vs-buy guidance aligned with business priorities."
  }),

  "devsecops": createServiceConfig({
    eyebrow: "DEVSECOPS",
    title: "Secure software delivery",
    titleAccent: "automated from commit to prod.",
    description:
      "CI/CD pipelines, dependency & container scanning, policy-as-code, secrets governance, and resilient release automation."
  }),

  "digital-transformation": createServiceConfig({
    eyebrow: "DIGITAL TRANSFORMATION",
    title: "End-to-end digital delivery",
    titleAccent: "anchored in business outcomes.",
    description:
      "Modernise customer journeys, back-office workflows, and core platforms with one accountable engineering partner."
  }),

  "service-gcc": createServiceConfig({
    eyebrow: "GLOBAL CAPABILITY CENTRES",
    title: "Dedicated engineering teams.",
    titleAccent: "Your roadmap. Your IP.",
    description:
      "Build and scale a dedicated software, AI, and data capability centre in India—embedded in your ways of working without losing architectural continuity.",
    primaryCta: { label: "Set Up a GCC in 90 Days", to: "/set-up-a-gcc-in-90-days" },
    secondaryCta: { label: "See Hungry Jack's story", to: "/stories/hungry-jacks-scaling-digital-operations" },
    capabilitiesHeading: "How we engage across GCC models.",
    capabilities: [
      { number: "01", title: "Dedicated Delivery Pod", description: "One autonomous, cross-functional squad embedded directly with your product and tech leads." },
      { number: "02", title: "Multi-Team Capability Centre", description: "Multiple squads sharing architecture, QA automation, DevSecOps, and AI foundations." },
      { number: "03", title: "Full Offshore Function", description: "A complete managed engineering organisation covering product, data, AI, and 24/7 reliability." },
      { number: "04", title: "90-Day Build-Operate Playbook", description: "Structured hiring, onboarding, security compliance, and shared sprint cadence." }
    ],
    proofSlug: "hungry-jacks-scaling-digital-operations",
    relatedLinks: [
      { label: "Dedicated Delivery Pod", to: "/dedicated-delivery-pod" },
      { label: "Multi-Team Capability Centre", to: "/multi-team-capability-centre" },
      { label: "Set Up a GCC in 90 Days", to: "/set-up-a-gcc-in-90-days" }
    ]
  }),

  "global-capability-centres": createServiceConfig({
    eyebrow: "GCC SETUP & SERVICES",
    title: "Your dedicated engineering hub",
    titleAccent: "operational in 90 days.",
    description:
      "Everything required to launch and scale a high-retention capability centre across Mohali, Hyderabad, and Kochi—with zero vendor lock-in.",
    proofSlug: "hungry-jacks-scaling-digital-operations"
  }),

  "dedicated-delivery-pod": createServiceConfig({
    eyebrow: "DEDICATED DELIVERY POD",
    title: "One focused squad",
    titleAccent: "shipping on your roadmap.",
    description:
      "Senior full-stack, AI, and QA engineers working side by side with your product owner inside your daily rituals and tooling.",
    proofSlug: "hungry-jacks-scaling-digital-operations"
  }),

  "multi-team-capability-centre": createServiceConfig({
    eyebrow: "MULTI-TEAM CAPABILITY CENTRE",
    title: "Scale multiple squads",
    titleAccent: "on shared foundations.",
    description:
      "Coordinate product engineering, data, AI, and QA streams under unified architecture and leadership continuity.",
    proofSlug: "hungry-jacks-scaling-digital-operations"
  }),

  "full-offshore-function": createServiceConfig({
    eyebrow: "FULL OFFSHORE FUNCTION",
    title: "A complete engineering function",
    titleAccent: "built around your enterprise.",
    description:
      "End-to-end delivery leadership, talent retention, security governance, and optional Build-Operate-Transfer flexibility.",
    proofSlug: "hungry-jacks-scaling-digital-operations"
  })
};
