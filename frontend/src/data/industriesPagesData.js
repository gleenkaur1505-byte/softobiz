// Structured data matching https://softobiz.com/ Industries Hub & all 7 individual industry pages

export const INDUSTRIES_LIST = [
  {
    number: "01",
    slug: "qsr",
    title: "Quick service restaurants",
    link: "/qsr",
    proofStat: "20% lift in digital ordering throughput",
    shortDescription:
      "Keep drive-through, kiosk, mobile ordering, and loyalty platforms reliable through peak meal rushes.",
    heroTitle: "Quick service restaurants.",
    heroAccent: "Engineered for peak service.",
    bullets: [
      "AI voice & digital ordering built for high-volume peak hours",
      "Unified loyalty, POS integration, and kitchen telemetry",
      "Dedicated multi-stream engineering pods"
    ],
    priorities: [
      { number: "01", title: "Peak-Hour Resilience", description: "Eliminate checkout latency and POS sync bottlenecks during lunch and dinner surges." },
      { number: "02", title: "Connected Ordering & Loyalty", description: "Unify mobile app, drive-through, kiosk, and third-party delivery data into one customer profile." },
      { number: "03", title: "Store-Level Visibility", description: "Surface real-time kitchen throughput, prep times, and inventory alerts across hundreds of outlets." }
    ],
    capabilities: [
      { number: "01", title: "Enterprise AI & Voice Ordering", description: "Automated order capture and upsell recommendations validated in live drive-through lanes.", link: "/enterprise-ai-services" },
      { number: "02", title: "Modern Data & Loyalty Pipelines", description: "Real-time customer and menu analytics connecting store POS with cloud platforms.", link: "/data-and-analytics" },
      { number: "03", title: "Cloud & Platform Engineering", description: "High-availability microservices and API gateways resilient to seasonal promos.", link: "/service-cloud" },
      { number: "04", title: "Quality & Release Automation", description: "Automated regression and load testing before every menu or POS update.", link: "/devsecops" },
      { number: "05", title: "Embedded GCC Engineering", description: "Cross-functional pods running AI, loyalty, data, and QA programmes continuously.", link: "/service-gcc" }
    ],
    proofSlug: "hungry-jacks-scaling-digital-operations",
    workflowSteps: [
      { step: "STEP 01 · ORDERING", title: "Capture across channels", detail: "Kiosk, app, and voice orders validated against live store availability and modifiers." },
      { step: "STEP 02 · ROUTING", title: "Kitchen orchestration", detail: "Orders paced cleanly to POS and kitchen display systems without dropped tickets." },
      { step: "STEP 03 · RETENTION", title: "Loyalty & telemetry", detail: "Real-time event streams feed personalisation and store performance dashboards." }
    ],
    assuranceEyebrow: "BUILT FOR THE ESTATE, NOT THE PILOT",
    assuranceHeading: "Tested across real restaurant infrastructure.",
    assuranceCopy:
      "Franchise estates run heterogeneous POS hardware, intermittent connectivity, and strict promotional bursts. We engineer fallback paths, offline resilience, and automated verification from day one."
  },
  {
    number: "02",
    slug: "retail-and-e-commerce",
    title: "Retail and e-commerce",
    link: "/retail-and-e-commerce",
    proofStat: "400K+ SKUs unified & searchable",
    shortDescription:
      "Connect semantic product search, real-time inventory, pricing, and omnichannel customer journeys.",
    heroTitle: "Retail and e-commerce.",
    heroAccent: "Search, stock, and conversion.",
    bullets: [
      "Semantic product discovery across large B2B & B2C catalogues",
      "Real-time ERP, warehouse, and storefront inventory synchronisation",
      "Automated order routing and customer self-service"
    ],
    priorities: [
      { number: "01", title: "Catalogue Discovery", description: "Help buyers find exact parts and SKUs even with incomplete specs or synonyms." },
      { number: "02", title: "Omnichannel Inventory", description: "Keep web, mobile, marketplace, and branch stock counts accurate in real time." },
      { number: "03", title: "Margin-Aware Fulfilment", description: "Optimise split shipments, click-and-collect, and return workflows automatically." }
    ],
    capabilities: [
      { number: "01", title: "AI Semantic Search & Recommendations", description: "Vector + hybrid search tuned for technical catalogues and high-intent conversion.", link: "/generative-ai-solutions" },
      { number: "02", title: "Cloud Commerce Modernisation", description: "API-first storefronts decoupled from legacy monolithic ERPs.", link: "/application-modernisation" },
      { number: "03", title: "Customer & Demand Analytics", description: "Unified SKU velocity, basket affinity, and demand forecasting.", link: "/data-and-analytics" },
      { number: "04", title: "Agentic Back-Office Automation", description: "Automate supplier onboarding, catalog enrichment, and invoice matching.", link: "/greenlight-operations" },
      { number: "05", title: "Dedicated Engineering Pods", description: "Continuous sprint velocity across storefront, ERP integrations, and QA.", link: "/dedicated-delivery-pod" }
    ],
    proofSlug: "pickles-auctions-growth-and-engagement",
    workflowSteps: [
      { step: "STEP 01 · DISCOVER", title: "Intent-aware search", detail: "Natural language and attribute queries resolve directly to stocked SKUs." },
      { step: "STEP 02 · ALLOCATE", title: "Live stock reservation", detail: "Real-time ERP stock checks prevent overselling during high-traffic campaigns." },
      { step: "STEP 03 · FULFIL", title: "Automated dispatch", detail: "Warehouse routing and proactive delivery notifications keep support volume low." }
    ],
    assuranceEyebrow: "COMMERCE AT ENTERPRISE SCALE",
    assuranceHeading: "Built around legacy ERP realities.",
    assuranceCopy:
      "Retail transformation rarely starts from a blank slate. We design clean integration layers around existing ERPs, PIMs, and WMS platforms so storefronts evolve rapidly without risking core operations."
  },
  {
    number: "03",
    slug: "healthcare",
    title: "Healthcare",
    link: "/healthcare",
    proofStat: "600K+ patient records migrated with zero downtime",
    shortDescription:
      "Modernise clinical and care platforms around continuity of care, privacy, and zero service disruption.",
    heroTitle: "Healthcare platforms.",
    heroAccent: "Engineered for continuity of care.",
    bullets: [
      "Zero-downtime care platform migrations and EHR integrations",
      "Governed document AI for clinical intake and referrals",
      "Security-first engineering aligned with healthcare privacy standards"
    ],
    priorities: [
      { number: "01", title: "Uninterrupted Care Delivery", description: "Migrate and modernise live clinical systems without disrupting patient appointments." },
      { number: "02", title: "Clean Interoperability", description: "Connect telehealth, scheduling, billing, and partner systems securely." },
      { number: "03", title: "Reduced Admin Burden", description: "Automate clinical intake extraction and referral triage with human verification." }
    ],
    capabilities: [
      { number: "01", title: "Clinical Platform Engineering", description: "Build modern patient portals, clinician workflows, and scheduling engines.", link: "/service-cloud" },
      { number: "02", title: "Phased Zero-Downtime Migrations", description: "Dual-write reconciliation and parity verification across 600K+ records.", link: "/data-and-cloud-transformation" },
      { number: "03", title: "Document & Intake AI", description: "Extract structured fields from referrals and forms with full clinician review.", link: "/enterprise-ai-services" },
      { number: "04", title: "DevSecOps & Auditability", description: "Role-based access, encryption, and immutable audit trails baked into CI/CD.", link: "/devsecops" },
      { number: "05", title: "Dedicated Healthcare Pods", description: "Long-lived teams retaining deep clinical workflow context.", link: "/service-gcc" }
    ],
    proofSlug: "eden-health-telehealth-migration",
    workflowSteps: [
      { step: "STEP 01 · INTAKE", title: "Structured patient onboarding", detail: "Validated digital forms and AI-assisted document extraction speed up triage." },
      { step: "STEP 02 · CARE", title: "Unified clinician view", detail: "Patient history, treatment plans, and telehealth tools in one responsive interface." },
      { step: "STEP 03 · FOLLOW-UP", title: "Coordinated continuity", detail: "Automated reminders and secure record sharing across care providers." }
    ],
    assuranceEyebrow: "SAFETY AND COMPLIANCE, ENGINEERED IN",
    assuranceHeading: "Verified migrations and governed clinical AI.",
    assuranceCopy:
      "Every data migration and AI workflow in healthcare demands verifiable accuracy. Our teams enforce automated parity checks, least-privilege access, and mandatory clinician sign-off."
  },
  {
    number: "04",
    slug: "automotive",
    title: "Automotive",
    link: "/automotive",
    proofStat: "300% increase in digital conversions",
    shortDescription:
      "Turn real-time vehicle data into high-concurrency auction platforms, valuations, and fleet intelligence.",
    heroTitle: "Automotive & auctions.",
    heroAccent: "Built for live bidding and pricing.",
    bullets: [
      "High-concurrency auction platforms handling peak bidding surges",
      "Automated inspection, valuation, and fleet lifecycle workflows",
      "Real-time marketplace analytics and buyer personalisation"
    ],
    priorities: [
      { number: "01", title: "Real-Time Auction Stability", description: "Ensure sub-second bid updates and zero downtime during flagship auction events." },
      { number: "02", title: "Faster Turnaround", description: "Automate vehicle intake, photography, condition grading, and listing publication." },
      { number: "03", title: "Accurate Market Pricing", description: "Combine historical sales and live marketplace signals for sharper reserve guidance." }
    ],
    capabilities: [
      { number: "01", title: "Marketplace & Bidding Engineering", description: "Event-driven architectures supporting thousands of concurrent live bidders.", link: "/service-cloud" },
      { number: "02", title: "Valuation & Pricing Analytics", description: "ML-assisted pricing models and market trend dashboards.", link: "/data-and-analytics" },
      { number: "03", title: "Computer Vision & Inspection", description: "Automated damage tagging and listing verification workflows.", link: "/computer-vision" },
      { number: "04", title: "Workflow Automation", description: "Accelerate post-sale settlement, logistics, and title processing.", link: "/greenlight-operations" },
      { number: "05", title: "Dedicated Engineering Pods", description: "Sustained product velocity across buyer apps and back-office tools.", link: "/service-gcc" }
    ],
    proofSlug: "pickles-auctions-growth-and-engagement",
    workflowSteps: [
      { step: "STEP 01 · INTAKE", title: "Vehicle inspection & listing", detail: "Automated condition workflows move inventory to auction 40% faster." },
      { step: "STEP 02 · BIDDING", title: "Live high-concurrency events", detail: "Low-latency web & mobile bidding stays rock-solid through peak demand." },
      { step: "STEP 03 · SETTLE", title: "Automated post-sale ops", detail: "Integrated invoicing, transport dispatch, and dealer reporting." }
    ],
    assuranceEyebrow: "HIGH-CONCURRENCY BY DESIGN",
    assuranceHeading: "Proven through peak auction traffic.",
    assuranceCopy:
      "When hundreds of bidders compete in the final 30 seconds of an auction, latency kills trust. We load-test and monitor every release against peak-event traffic profiles."
  },
  {
    number: "05",
    slug: "technology-and-saas",
    title: "Technology and SaaS",
    link: "/technology-and-saas",
    proofStat: "2x–3x faster feature delivery with dedicated pods",
    shortDescription:
      "Scale multi-tenant SaaS architectures, embed AI capabilities, and expand engineering capacity safely.",
    heroTitle: "Technology and SaaS.",
    heroAccent: "Scale your platform and roadmap.",
    bullets: [
      "Embedded AI features shipped into multi-tenant SaaS products",
      "Platform modernisation, tenant isolation, and observability",
      "Dedicated pods and capability centres that retain product IP"
    ],
    priorities: [
      { number: "01", title: "Roadmap Acceleration", description: "Clear engineering bottlenecks by pairing senior architects with dedicated product pods." },
      { number: "02", title: "Native AI Differentiation", description: "Embed governed copilots and workflow agents without exposing cross-tenant data." },
      { number: "03", title: "Enterprise Readiness", description: "Deliver SSO, RBAC, audit logs, and SOC2-aligned engineering practices." }
    ],
    capabilities: [
      { number: "01", title: "Product & SaaS Engineering", description: "Full-stack React, Node, Python, and cloud microservices built for multi-tenancy.", link: "/service-cloud" },
      { number: "02", title: "Embedded AI & Agentic Features", description: "Tenant-scoped retrieval, tool calling, and usage metering.", link: "/scaled-genai-and-ai-platforms" },
      { number: "03", title: "Greenlight Applied Engineering", description: "AI-accelerated SDLC with independent verification gates.", link: "/greenlight-engineer" },
      { number: "04", title: "Dedicated Delivery Pods", description: "Integrate seamlessly into your GitHub, Jira, and release cadences.", link: "/dedicated-delivery-pod" },
      { number: "05", title: "Cloud FinOps & Reliability", description: "Optimise per-tenant unit economics as usage scales.", link: "/cloud-optimization" }
    ],
    proofSlug: "pickles-auctions-growth-and-engagement",
    workflowSteps: [
      { step: "STEP 01 · ALIGN", title: "Embed into your SDLC", detail: "Pods adopt your branching, code review, and security policies from week one." },
      { step: "STEP 02 · BUILD", title: "Ship weekly increments", detail: "Feature flags, automated tests, and independent verification protect main." },
      { step: "STEP 03 · SCALE", title: "Retain context & IP", detail: "Your team owns every line of code, architecture decision, and runbook." }
    ],
    assuranceEyebrow: "BUILT FOR SOFTWARE COMPANIES",
    assuranceHeading: "Multi-tenant security and predictable velocity.",
    assuranceCopy:
      "SaaS vendors cannot afford leaky tenant boundaries or regressions on Friday deployments. Greenlight verification keeps velocity high while protecting production stability."
  },
  {
    number: "06",
    slug: "media-and-marketing",
    title: "Media and marketing",
    link: "/media-and-marketing",
    proofStat: "Unified audience analytics & automated content ops",
    shortDescription:
      "Build high-scale content platforms, audience attribution pipelines, and AI-assisted campaign workflows.",
    heroTitle: "Media and marketing.",
    heroAccent: "Content speed and audience clarity.",
    bullets: [
      "Real-time audience attribution and campaign performance platforms",
      "AI-assisted content tagging, metadata enrichment, and workflows",
      "High-throughput APIs built for global media distribution"
    ],
    priorities: [
      { number: "01", title: "Cross-Channel Attribution", description: "Unify ad, web, app, and CRM events into clean measurement pipelines." },
      { number: "02", title: "Content Operations Velocity", description: "Automate metadata tagging, asset search, and campaign QA." },
      { number: "03", title: "Global Distribution Scale", description: "Low-latency APIs and caching architectures for millions of daily impressions." }
    ],
    capabilities: [
      { number: "01", title: "Audience Data Platforms", description: "High-volume event ingestion and identity resolution.", link: "/data-and-analytics" },
      { number: "02", title: "Applied Content AI", description: "Automated summarisation, classification, and brand-safe generation.", link: "/generative-ai-solutions" },
      { number: "03", title: "High-Scale Cloud APIs", description: "Edge caching and autoscaling media delivery backends.", link: "/service-cloud" },
      { number: "04", title: "BI & Executive Reporting", description: "Live campaign ROI dashboards for advertisers and internal teams.", link: "/bi-and-visualization" },
      { number: "05", title: "Dedicated Engineering Pods", description: "Sustained feature delivery across web, mobile, and data.", link: "/service-gcc" }
    ],
    proofSlug: "pickles-auctions-growth-and-engagement",
    workflowSteps: [
      { step: "STEP 01 · INGEST", title: "Stream audience events", detail: "Capture impressions, clicks, and conversions cleanly at scale." },
      { step: "STEP 02 · ENRICH", title: "AI & attribution modelling", detail: "Connect content metadata with multi-touch performance metrics." },
      { step: "STEP 03 · ACTIVATE", title: "Faster campaign decisions", detail: "Self-serve dashboards and automated anomaly alerts for media teams." }
    ],
    assuranceEyebrow: "HIGH-VOLUME EVENT PIPELINES",
    assuranceHeading: "Engineered for real-time measurement.",
    assuranceCopy:
      "Media and martech teams lose margin when reporting lags behind live campaigns. We build reliable streaming data and cloud architectures that stay fast at scale."
  },
  {
    number: "07",
    slug: "banking-and-financial-services",
    title: "Banking and financial services",
    link: "/banking-and-financial-services",
    proofStat: "Governed AI with full auditability",
    shortDescription:
      "Modernise core workflows, strengthen fraud and risk analytics, and deploy governed AI with human sign-off.",
    heroTitle: "Banking and financial services.",
    heroAccent: "Governed AI and core modernisation.",
    bullets: [
      "Audit-ready AI workflows with deterministic verification gates",
      "Fraud detection, risk scoring, and KYC/document automation",
      "Incremental core platform modernisation with zero disruption"
    ],
    priorities: [
      { number: "01", title: "Regulatory Auditability", description: "Every AI decision and code release carries lineage, evidence, and human approval." },
      { number: "02", title: "Operational Straight-Through Processing", description: "Reduce manual KYC, underwriting, and reconciliation bottlenecks safely." },
      { number: "03", title: "Legacy Core Resilience", description: "Modernise customer channels around core ledgers via clean API boundaries." }
    ],
    capabilities: [
      { number: "01", title: "Governed Enterprise AI", description: "Explainable assistants and document extraction inside strict VPC boundaries.", link: "/greenlight-enterprise" },
      { number: "02", title: "Risk & Fraud Data Platforms", description: "Real-time transaction feature pipelines and anomaly scoring.", link: "/data-and-analytics" },
      { number: "03", title: "Core Application Modernisation", description: "Phased migration of customer portals and internal advisor platforms.", link: "/application-modernisation" },
      { number: "04", title: "DevSecOps & Compliance", description: "Automated security scanning, policy-as-code, and change evidence.", link: "/devsecops" },
      { number: "05", title: "Dedicated Engineering Pods", description: "Background-verified engineering teams aligned to financial controls.", link: "/service-gcc" }
    ],
    proofSlug: "eden-health-telehealth-migration",
    workflowSteps: [
      { step: "STEP 01 · VERIFY", title: "Automated KYC & intake", detail: "Extract and cross-check customer documents with human exception review." },
      { step: "STEP 02 · SCORE", title: "Governed decision support", detail: "Combine deterministic rules with auditable AI summaries for analysts." },
      { step: "STEP 03 · AUDIT", title: "Complete evidence trail", detail: "Every action, prompt, and approval logged for compliance review." }
    ],
    assuranceEyebrow: "GOVERNED BY ARCHITECTURE",
    assuranceHeading: "Built for regulated financial environments.",
    assuranceCopy:
      "In financial services, speed without evidence is unacceptable. Greenlight ensures every AI model and software release operates within verifiable security and human-approval controls."
  }
];

export const INDUSTRIES_BY_SLUG = INDUSTRIES_LIST.reduce((acc, item) => {
  acc[item.slug] = item;
  return acc;
}, {});
