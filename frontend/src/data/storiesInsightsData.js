// Structured data matching https://softobiz.com/ Stories, Case Studies, Insights & Readiness Scorecard

export const STORY_CATEGORIES = [
  "All",
  "Commerce & distribution",
  "Restaurant operations",
  "Healthcare platforms",
  "Mobility & logistics",
  "Technology products",
  "Enterprise & public-sector systems"
];

export const RICH_STORIES_BY_SLUG = {
  "pickles-auctions-growth-and-engagement": {
    slug: "pickles-auctions-growth-and-engagement",
    clientName: "PICKLES",
    categoryTag: "AUTOMOTIVE AUCTIONS",
    domain: "Mobility & logistics",
    region: "Australia",
    practiceLead: "Cloud & Platform Engineering",
    metricValue: "300%",
    metricLabel: "increase in conversions",
    title: "Built for peak bidding.",
    shortDescription:
      "We modernised the auction platform and automated workflows—delivering 300% more conversions, 30% higher operational efficiency, and 40% faster auction turnaround.",
    kpis: [
      { value: "300%", label: "Increase in conversions" },
      { value: "30%", label: "Operational efficiency gain" },
      { value: "40%", label: "Faster auction turnaround" },
      { value: "Zero", label: "Peak-event downtime" }
    ],
    clientOverview:
      "Pickles is one of Australia's largest vehicle, salvage, and industrial auction marketplaces, running high-concurrency live events nationwide.",
    challenges: [
      { number: "01", title: "Peak Bidding Bottlenecks", detail: "Legacy platform architecture struggled under sudden final-minute auction traffic spikes." },
      { number: "02", title: "Manual Listing Workflows", detail: "Vehicle intake, inspection grading, and publication required slow manual handoffs." },
      { number: "03", title: "Fragmented Buyer Experience", detail: "Disjointed search and checkout flows held back digital buyer conversion." }
    ],
    built: [
      { number: "01", title: "Scalable Event Architecture", detail: "Re-engineered real-time bidding APIs and caching layers for sub-second updates." },
      { number: "02", title: "Automated Intake Pipelines", detail: "Streamlined vehicle condition capture and publication workflows across yards." },
      { number: "03", title: "Modern Buyer Experience", detail: "Responsive discovery, watchlist, and live bidding flows built for mobile and web." },
      { number: "04", title: "Automated Verification", detail: "Load testing and CI/CD quality gates embedded ahead of major national events." }
    ],
    servicesUsed: [
      { label: "Cloud & Platform Engineering", to: "/service-cloud" },
      { label: "Application Modernisation", to: "/application-modernisation" },
      { label: "Data & Analytics", to: "/data-and-analytics" }
    ]
  },
  "eden-health-telehealth-migration": {
    slug: "eden-health-telehealth-migration",
    clientName: "EDEN HEALTH",
    categoryTag: "CLOUD & DATA",
    domain: "Healthcare platforms",
    region: "Australia",
    practiceLead: "Data & Cloud Transformation",
    metricValue: "600K+",
    metricLabel: "records migrated",
    title: "A new care platform. Uninterrupted service.",
    shortDescription:
      "We built HealthOS and migrated 600K+ patient and treatment records in two coordinated phases, with zero reported patient-facing downtime.",
    kpis: [
      { value: "600K+", label: "Patient & treatment records migrated" },
      { value: "2", label: "Coordinated migration phases" },
      { value: "Zero", label: "Patient-facing downtime" },
      { value: "100%", label: "Reconciled data parity" }
    ],
    clientOverview:
      "Eden Health delivers coordinated clinical and telehealth services where uninterrupted access to patient history and treatment schedules is critical.",
    challenges: [
      { number: "01", title: "Zero-Downtime Requirement", detail: "Clinicians and patients needed continuous platform access throughout cutover." },
      { number: "02", title: "Complex Clinical Schemas", detail: "Hundreds of thousands of historical notes, prescriptions, and appointments required exact mapping." },
      { number: "03", title: "Strict Audit Trail", detail: "Every migrated record demanded automated checksum and parity verification." }
    ],
    built: [
      { number: "01", title: "HealthOS Core Platform", detail: "Modern clinical portal and telehealth scheduling architecture built for scale." },
      { number: "02", title: "Phased Dual-Write Migration", detail: "Automated ETL pipelines with real-time validation across two clean rollout phases." },
      { number: "03", title: "Automated Parity Engine", detail: "Record-by-record reconciliation verifying completeness before legacy retirement." },
      { number: "04", title: "Security & Access Controls", detail: "Role-based clinician access, encryption at rest/transit, and audit logging." }
    ],
    servicesUsed: [
      { label: "Data & Cloud Transformation", to: "/data-and-cloud-transformation" },
      { label: "DevSecOps", to: "/devsecops" },
      { label: "Healthcare Solutions", to: "/healthcare" }
    ]
  },
  "hungry-jacks-scaling-digital-operations": {
    slug: "hungry-jacks-scaling-digital-operations",
    clientName: "HUNGRY JACK'S",
    categoryTag: "GLOBAL CAPABILITY CENTRE",
    domain: "Restaurant operations",
    region: "Australia",
    practiceLead: "Global Capability Centres",
    metricValue: "One team",
    metricLabel: "across four programmes",
    title: "An embedded engineering function.",
    shortDescription:
      "AI ordering, loyalty, data, and quality engineering delivered together as an integrated extension of Hungry Jack's internal digital team.",
    kpis: [
      { value: "4", label: "Connected engineering programmes" },
      { value: "61%", label: "Faster release cadence" },
      { value: "20%", label: "Digital ordering throughput lift" },
      { value: "100%", label: "IP & roadmap retained" }
    ],
    clientOverview:
      "Hungry Jack's operates hundreds of quick-service restaurants across Australia, serving millions of customers across drive-through, kiosk, and mobile channels.",
    challenges: [
      { number: "01", title: "Multi-Stream Coordination", detail: "Ordering, loyalty, data analytics, and QA needed unified engineering ownership." },
      { number: "02", title: "Peak Service Demands", detail: "Promotional campaigns and meal rushes require rock-solid restaurant uptime." },
      { number: "03", title: "Context Retention", detail: "Short-term contractors created knowledge loss across complex POS integrations." }
    ],
    built: [
      { number: "01", title: "Dedicated GCC Pods", detail: "Long-lived squads embedded directly alongside Hungry Jack's technology leaders." },
      { number: "02", title: "AI & Digital Ordering", detail: "Streamlined ordering channels and automated drive-through integrations." },
      { number: "03", title: "Loyalty & Data Pipelines", detail: "Unified event pipelines powering personalisation and store reporting." },
      { number: "04", title: "Automated QA & Release Gates", detail: "Continuous regression suites protecting every national app and POS rollout." }
    ],
    servicesUsed: [
      { label: "Global Capability Centres", to: "/service-gcc" },
      { label: "Enterprise AI", to: "/enterprise-ai-services" },
      { label: "Quick Service Restaurants", to: "/qsr" }
    ]
  },
  "blackwoods-semantic-commerce-search": {
    slug: "blackwoods-semantic-commerce-search",
    clientName: "BLACKWOODS",
    categoryTag: "COMMERCE & DISTRIBUTION",
    domain: "Commerce & distribution",
    region: "Australia",
    practiceLead: "AI & Data Engineering",
    metricValue: "400K+",
    metricLabel: "industrial SKUs searchable",
    title: "Cross-practice AI search at B2B scale.",
    shortDescription:
      "Unified 400K+ industrial and safety SKUs with semantic AI search, modernised cloud APIs, and governed data pipelines.",
    kpis: [
      { value: "400K+", label: "Technical SKUs indexed" },
      { value: "35%", label: "Higher search-to-cart rate" },
      { value: "4", label: "Practices integrated" },
      { value: "<150ms", label: "P95 search latency" }
    ],
    clientOverview:
      "Blackwoods is Australia's premier industrial and safety supplier serving enterprise trade and mining customers across massive technical catalogues.",
    challenges: [
      { number: "01", title: "Complex Part Nomenclature", detail: "Keyword search missed synonyms, standards codes, and trade terminology." },
      { number: "02", title: "Fragmented Product Attributes", detail: "Supplier specs lived across inconsistent ERP tables and PDFs." },
      { number: "03", title: "Contract Pricing Rules", detail: "Search results needed instant per-account contract pricing and branch stock." }
    ],
    built: [
      { number: "01", title: "Hybrid Vector Search", detail: "Combined semantic embeddings with exact SKU and specification matching." },
      { number: "02", title: "Catalogue Enrichment Pipeline", detail: "Automated AI attribute extraction normalising 400K+ product descriptions." },
      { number: "03", title: "Real-Time Stock & Pricing API", detail: "Low-latency ERP integration preserving account-specific pricing." },
      { number: "04", title: "Search Telemetry", detail: "Continuous zero-result monitoring and relevance tuning." }
    ],
    servicesUsed: [
      { label: "Applied AI Solutions", to: "/generative-ai-solutions" },
      { label: "Data & Analytics", to: "/data-and-analytics" },
      { label: "Retail & E-Commerce", to: "/retail-and-e-commerce" }
    ]
  }
};

export const EXTRA_STORIES = [
  {
    ...RICH_STORIES_BY_SLUG["blackwoods-semantic-commerce-search"],
    image: "/uploads/seed/industry-2.svg"
  },
  {
    slug: "clientpoint-partner-integration-pod",
    clientName: "CLIENTPOINT",
    categoryTag: "TECHNOLOGY & SAAS",
    domain: "Technology products",
    metricValue: "3x",
    metricLabel: "faster partner integrations",
    title: "Driving SaaS partner integrations at speed.",
    shortDescription:
      "Embedded product and API engineering pod accelerating enterprise CRM, e-signature, and billing integrations.",
    image: "/uploads/seed/industry-5.svg"
  },
  {
    slug: "wesfarmers-enterprise-data-modernisation",
    clientName: "ENTERPRISE RETAIL GROUP",
    categoryTag: "ENTERPRISE & PUBLIC SECTOR",
    domain: "Enterprise & public-sector systems",
    metricValue: "100%",
    metricLabel: "governed metric lineage",
    title: "Unified enterprise reporting across divisions.",
    shortDescription:
      "Consolidated multi-division financial and supply-chain pipelines onto a governed cloud lakehouse.",
    image: "/uploads/seed/service-2.svg"
  }
];

export const INSIGHTS_ARTICLES = [
  {
    slug: "buy-vs-build-ai",
    category: "AI TRANSFORMATION",
    type: "Guide",
    readTime: "7 min read",
    publishedDate: "2026",
    author: "Softobiz AI Architecture Group",
    title: "Buy vs. Build for Enterprise AI: A Practical Decision Framework",
    shortDescription:
      "When off-the-shelf SaaS AI works, when it breaks down at integration boundaries, and how to decide where custom agentic systems pay back.",
    takeaways: [
      "Buy commodity productivity tools (meeting notes, generic drafting); build where workflows touch proprietary data and business rules.",
      "Hidden costs of SaaS AI appear when permissions, ERP write-backs, and audit trails are bolted on late.",
      "A 30-day prototype against real enterprise data resolves build-vs-buy debates faster than vendor RFPs."
    ],
    sections: [
      {
        id: "why-binary-fails",
        heading: "Why 'always buy' and 'always build' both fail",
        body:
          "Treating every AI requirement as a custom build wastes engineering capacity on solved problems. Treating every requirement as a SaaS purchase leaves you with disconnected copilots that cannot safely act inside your core ERP, CRM, or pricing rules."
      },
      {
        id: "five-criteria",
        heading: "Five criteria to evaluate before committing",
        body:
          "Score each initiative across competitive differentiation, data sensitivity & ACL complexity, system-of-record write-back needs, accuracy SLA, and 24-month total cost of ownership."
      },
      {
        id: "greenlight-approach",
        heading: "De-risking the build path with Greenlight",
        body:
          "When custom engineering is warranted, reusable retrieval foundations, model-agnostic gateways, and independent verification cut time-to-production from months to weeks."
      }
    ]
  },
  {
    slug: "ai-dlc-governance-in-production",
    category: "APPLIED ENGINEERING",
    type: "Engineering",
    readTime: "6 min read",
    publishedDate: "2026",
    author: "Greenlight Engineering Team",
    title: "How to Keep AI-Generated Code Safe to Ship in Enterprise Repos",
    shortDescription:
      "Why raw AI coding speed creates review bottlenecks—and how independent verification and human sign-off gates protect main.",
    takeaways: [
      "Code generation is cheap; reviewing large ungrounded pull requests is the real bottleneck.",
      "Attach specification diffs, impact maps, and automated security/test proofs to every AI-assisted change.",
      "Separate the proposing agent from the verifying twin."
    ],
    sections: [
      {
        id: "review-bottleneck",
        heading: "The hidden bottleneck: unverified PR volume",
        body:
          "When teams adopt coding agents without structured verification, PR volume doubles while senior engineers spend hours deciphering implicit assumptions."
      },
      {
        id: "three-gates",
        heading: "The three Greenlight signature gates",
        body:
          "Require human approval at specification, technical blueprint, and production release—backed by automated twin checks in between."
      }
    ]
  },
  {
    slug: "gcc-90-day-playbook",
    category: "GLOBAL CAPABILITY CENTRES",
    type: "Playbook",
    readTime: "8 min read",
    publishedDate: "2026",
    author: "Softobiz Delivery Leadership",
    title: "The 90-Day Playbook for Launching an AI-Ready Capability Centre",
    shortDescription:
      "How mid-market and enterprise teams stand up dedicated India engineering hubs without losing product context or IP.",
    takeaways: [
      "Start with one high-ownership pod led by senior architects rather than junior seat-filling.",
      "Embed squads directly into your GitHub, Jira, and security posture from day one.",
      "Measure business outcomes and retention, not headcount alone."
    ],
    sections: [
      {
        id: "pod-first",
        heading: "Why pod-first launches outperform mass hiring",
        body:
          "Launching with a cohesive cross-functional pod establishes architectural standards and delivery rhythm in the first 60 days."
      },
      {
        id: "retention",
        heading: "Keeping domain context as you scale",
        body:
          "Clear product ownership and direct collaboration with business stakeholders drive long-term continuity."
      }
    ]
  },
  {
    slug: "agentic-operations-beyond-rpa",
    category: "AGENTIC OPERATIONS",
    type: "Perspective",
    readTime: "5 min read",
    publishedDate: "2026",
    author: "Intelligent Automation Practice",
    title: "Moving Beyond Brittle RPA with Human-Supervised Agents",
    shortDescription:
      "Why deterministic bots break on messy invoices and emails—and how bounded agents close the operational gap safely.",
    takeaways: [
      "Traditional RPA excels at structured UI clicks but breaks whenever document formats change.",
      "Agentic workflows combine LLM reasoning with strict tool permissions and human exception queues.",
      "Start with one high-volume back-office queue and shadow-run before full automation."
    ],
    sections: [
      {
        id: "manual-bridge",
        heading: "The hidden manual layer between enterprise systems",
        body:
          "Operations teams spend thousands of hours copying context between emails, PDFs, spreadsheets, and ERPs."
      },
      {
        id: "bounded-autonomy",
        heading: "Bounded autonomy in practice",
        body:
          "Every high-value or low-confidence action pauses cleanly for one-click human confirmation."
      }
    ]
  }
];

export const SCORECARD_DIMENSIONS = [
  { id: "strategy", name: "01 Strategy & Sponsorship", desc: "Clear business outcomes and executive ownership" },
  { id: "data", name: "02 Data & Context Readiness", desc: "Accessible, governed, permissioned enterprise data" },
  { id: "architecture", name: "03 Platform & Integration", desc: "APIs, cloud boundaries, and observability" },
  { id: "verification", name: "04 Verification & Guardrails", desc: "Independent testing, evals, and human approval gates" },
  { id: "talent", name: "05 Delivery & Operating Model", desc: "Cross-functional teams and continuous ownership" }
];

export const SCORECARD_QUESTIONS = [
  {
    dimension: "strategy",
    dimensionLabel: "01 · Strategy & Sponsorship",
    question: "How are AI initiatives currently prioritised across your organisation?",
    options: [
      { score: 0, label: "Ad-hoc tool experiments without shared business metrics" },
      { score: 1, label: "Isolated department pilots with preliminary ROI hypotheses" },
      { score: 2, label: "Ranked backlog tied to P&L impact and clear executive sponsors" }
    ]
  },
  {
    dimension: "strategy",
    dimensionLabel: "01 · Strategy & Sponsorship",
    question: "Who holds formal accountability when an AI system ships into production?",
    options: [
      { score: 0, label: "Unclear split between IT, vendors, and business units" },
      { score: 1, label: "Project lead owns delivery, but ongoing operations are informal" },
      { score: 2, label: "Named business and engineering owners govern SLAs and risk" }
    ]
  },
  {
    dimension: "data",
    dimensionLabel: "02 · Data & Context Readiness",
    question: "How accessible is your core operational data for AI retrieval or tool calls?",
    options: [
      { score: 0, label: "Trapped in silos, spreadsheets, or undocumented legacy schemas" },
      { score: 1, label: "Central warehouse exists, but real-time APIs and docs lag behind" },
      { score: 2, label: "Clean pipelines, semantic definitions, and documented APIs ready" }
    ]
  },
  {
    dimension: "data",
    dimensionLabel: "02 · Data & Context Readiness",
    question: "How well do user permissions (ACLs/RBAC) carry over into AI workflows?",
    options: [
      { score: 0, label: "Not enforced—users could query documents beyond their role" },
      { score: 1, label: "Handled manually per prototype with static service accounts" },
      { score: 2, label: "Identity-propagated RBAC enforced consistently at retrieval time" }
    ]
  },
  {
    dimension: "architecture",
    dimensionLabel: "03 · Platform & Integration",
    question: "How do teams connect LLMs and agents to ERPs, CRMs, or internal services?",
    options: [
      { score: 0, label: "Copy-paste bridges or one-off scripts per team" },
      { score: 1, label: "Point-to-point webhooks without shared rate limiting or logging" },
      { score: 2, label: "Shared model gateway, typed tool contracts, and full telemetry" }
    ]
  },
  {
    dimension: "architecture",
    dimensionLabel: "03 · Platform & Integration",
    question: "Can you track inference cost, latency, and model drift in production?",
    options: [
      { score: 0, label: "Only visible when the monthly cloud invoice arrives" },
      { score: 1, label: "Basic API logs, no per-workflow cost or quality tracking" },
      { score: 2, label: "Real-time FinOps, latency dashboards, and drift alerts active" }
    ]
  },
  {
    dimension: "verification",
    dimensionLabel: "04 · Verification & Guardrails",
    question: "How is AI-generated code or agent output verified before reaching production?",
    options: [
      { score: 0, label: "Manual spot-checks only—no automated evaluation or twin verification" },
      { score: 1, label: "Standard unit tests, but no AI-specific evals or impact maps" },
      { score: 2, label: "Independent verification suite (evals, SAST, tests) + human sign-off" }
    ]
  },
  {
    dimension: "verification",
    dimensionLabel: "04 · Verification & Guardrails",
    question: "What happens when an autonomous agent encounters low confidence or high financial risk?",
    options: [
      { score: 0, label: "Runs unchecked or fails silently" },
      { score: 1, label: "Throws generic error alerts for engineers to debug manually" },
      { score: 2, label: "Pauses cleanly in a human approval queue with full audit context" }
    ]
  },
  {
    dimension: "talent",
    dimensionLabel: "05 · Delivery & Operating Model",
    question: "Do your teams have repeatable engineering foundations for new AI use cases?",
    options: [
      { score: 0, label: "Every squad builds auth, prompts, and guardrails from scratch" },
      { score: 1, label: "Shared guidelines exist, but implementation varies per team" },
      { score: 2, label: "Reusable templates and platform blueprints accelerate every build" }
    ]
  },
  {
    dimension: "talent",
    dimensionLabel: "05 · Delivery & Operating Model",
    question: "How is engineering context retained across releases and vendor boundaries?",
    options: [
      { score: 0, label: "Heavy reliance on short-term contractors; context leaves regularly" },
      { score: 1, label: "Core team retains architecture, but delivery pods rotate frequently" },
      { score: 2, label: "Dedicated, embedded teams retain domain context, repos, and IP" }
    ]
  }
];
