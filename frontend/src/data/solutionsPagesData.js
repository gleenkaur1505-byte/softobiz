// Structured data matching https://softobiz.com/ Greenlight, Solutions Catalog & Packaged Offers

export const GREENLIGHT_TRACKS = [
  {
    slug: "greenlight-engineer",
    link: "/greenlight-engineer",
    eyebrow: "BUILD SOFTWARE",
    title: "Applied Engineering",
    summary:
      "AI-led software delivery across the SDLC—where an agent proposes, an independent verifier checks, and your engineers approve.",
    heroTitle: "Applied Engineering.",
    heroAccent: "AI speed with verified merges.",
    bullets: [
      "Agents propose specs, code changes, and impact maps from real repo context",
      "Independent digital twin / verifier validates tests, security, and regressions",
      "Engineers hold formal sign-off at spec, architecture, and release"
    ],
    failureCards: [
      { title: "Unreviewed Volume", detail: "AI generates large PRs faster than senior engineers can safely audit." },
      { title: "Unverified Merge", detail: "Plausible-looking code slips edge-case bugs or hidden regressions into main." },
      { title: "Stranded Reasoning", detail: "Prompt context disappears after merge, leaving teams unable to explain why code changed." },
      { title: "Unmanaged Spend", detail: "Tool sprawl and uncontrolled model tokens inflate engineering cost without clarity." }
    ],
    governedLayers: [
      { number: "01", title: "Context Layer", detail: "Grounded specifications, domain rules, and architecture invariants captured in the repo." },
      { number: "02", title: "Blueprint Layer", detail: "Impact maps and technical plans approved before a single production file is modified." },
      { number: "03", title: "Verification Map", detail: "Automated test suites, SAST security checks, and parity proofs attached to every PR." }
    ],
    mechanism: [
      { role: "THE AGENT", verb: "Proposes", detail: "Drafts technical plans, code diffs, and targeted tests from Jira/repo specifications." },
      { role: "THE TWIN", verb: "Verifies", detail: "Independent checks validate test coverage, security posture, and API contract parity." },
      { role: "THE HUMAN", verb: "Governs", detail: "Your lead engineers review the evidence pack and issue the greenlight to merge." }
    ]
  },
  {
    slug: "greenlight-enterprise",
    link: "/greenlight-enterprise",
    eyebrow: "ADOPT ENTERPRISE AI",
    title: "Intelligent Enterprise",
    summary:
      "Bring governed AI into your existing systems of record, teams, and permissions—without leaking data or ripping out core platforms.",
    heroTitle: "Intelligent Enterprise.",
    heroAccent: "AI that adapts to your systems.",
    bullets: [
      "Context bridge connecting LLMs safely to ERP, CRM, and document stores",
      "Role-based permissions, PII redaction, and immutable prompt audit trails",
      "From scoped 30-day prototype to multi-department production scale"
    ],
    architectureTabs: [
      {
        id: "01",
        label: "01 Context Bridge",
        title: "A context bridge to your systems of record",
        description:
          "Connect enterprise search and tool-calling APIs directly to SharePoint, Salesforce, SAP, and internal SQL stores while respecting existing user ACL permissions."
      },
      {
        id: "02",
        label: "02 Guardrail Spine",
        title: "Policy enforcement, PII masking, and prompt firewall",
        description:
          "Every request and model response passes through deterministic guardrails, hallucination checks, and sensitive-data redaction before reaching users."
      },
      {
        id: "03",
        label: "03 Evaluation Hub",
        title: "Continuous accuracy benchmarks and cost telemetry",
        description:
          "Measure groundedness, retrieval precision, latency, and token unit economics across every model upgrade."
      },
      {
        id: "04",
        label: "04 Human Sign-off",
        title: "Clear accountability across security, legal, and business owners",
        description:
          "Protect sensitive data, prove compliance to auditors, and ensure business owners retain full control of AI behaviour."
      }
    ],
    accountability: [
      { label: "PROTECT", title: "Zero cross-tenant or permission leaks", detail: "Strict RBAC enforcement and private VPC/cloud model hosting." },
      { label: "PROVE", title: "Audit-ready decision lineage", detail: "Every retrieved chunk, citation, and tool call logged for inspection." },
      { label: "OWN", title: "No black-box model lock-in", detail: "Swap OpenAI, Azure, Anthropic, or Gemini models cleanly behind one gateway." }
    ]
  },
  {
    slug: "greenlight-operations",
    link: "/greenlight-operations",
    eyebrow: "RUN AGENTIC OPERATIONS",
    title: "Agentic Operations",
    summary:
      "Connect messy back-office business workflows with adaptive AI agents—while keeping people firmly in control of exceptions and approvals.",
    heroTitle: "Agentic Operations.",
    heroAccent: "Run back-office work with control.",
    bullets: [
      "Automate unstructured work between ERPs, emails, PDFs, and spreadsheets",
      "Handles exceptions intelligently where brittle RPA scripts break",
      "Mandatory human approval queues on financial and high-risk steps"
    ],
    comparisonRows: [
      { aspect: "Input Handling", ruleBased: "Breaks when invoice or email layout shifts", agentic: "Extracts meaning across unstructured docs & messages" },
      { aspect: "Exception Paths", ruleBased: "Fails silently or dumps unparsed queues", agentic: "Reasons over policy rules & routes clear summaries to staff" },
      { aspect: "Governance", ruleBased: "Hardcoded scripts without confidence checks", agentic: "Confidence thresholds + human greenlight gates" }
    ],
    pillars: [
      { number: "01", title: "Bounded Autonomy", detail: "Agents only execute pre-approved tools within strict spend and permission caps." },
      { number: "02", title: "Human Exception Queues", detail: "Low-confidence or high-value actions pause cleanly for one-click staff approval." },
      { number: "03", title: "Live SLA Monitoring", detail: "Real-time queue throughput, accuracy metrics, and full action replay." }
    ]
  }
];

export const CATALOG_OFFERS = [
  {
    title: "AI Readiness Assessment",
    link: "/ai-readiness-assessment",
    duration: "2 Weeks",
    capability: "AI",
    industry: "Banking",
    partner: "Microsoft",
    summary: "Score data, architecture, governance, and priority AI use cases in 10 business days."
  },
  {
    title: "GenAI Prototype in 30 Days",
    link: "/genai-prototype-in-30-days",
    duration: "30 Days",
    capability: "AI",
    industry: "Healthcare",
    partner: "AWS",
    summary: "Build and evaluate a working governed GenAI assistant connected to your real data."
  },
  {
    title: "Set Up a GCC in 90 Days",
    link: "/set-up-a-gcc-in-90-days",
    duration: "90 Days",
    capability: "GCC",
    industry: "Technology",
    partner: "Microsoft",
    summary: "Stand up an IP-owned engineering capability centre with vetted pods and governance."
  },
  {
    title: "RPA Pilot in 6 Weeks",
    link: "/rpa-pilot-in-6-weeks",
    duration: "6 Weeks",
    capability: "Automation",
    industry: "Automotive",
    partner: "UiPath",
    summary: "Automate a high-friction back-office process with measurable hours saved."
  },
  {
    title: "Databricks Lakehouse Jumpstart",
    link: "/data-and-cloud-transformation",
    duration: "6 Weeks",
    capability: "Data",
    industry: "Retail",
    partner: "Databricks",
    summary: "Migrate fragmented silos into a governed Unity Catalog lakehouse ready for BI and AI."
  },
  {
    title: "Cloud FinOps & Cost Reset",
    link: "/cloud-optimization",
    duration: "3 Weeks",
    capability: "Cloud",
    industry: "Technology",
    partner: "AWS",
    summary: "Audit compute, storage, and database spend to deliver immediate 20–35% cloud savings."
  },
  {
    title: "Agentic Service Desk Accelerator",
    link: "/greenlight-operations",
    duration: "4 Weeks",
    capability: "AI",
    industry: "Media",
    partner: "Salesforce",
    summary: "Connect triage agents to CRM & ticketing systems with human-verified responses."
  },
  {
    title: "Zero-Downtime App Modernisation",
    link: "/application-modernisation",
    duration: "8 Weeks",
    capability: "Cloud",
    industry: "Healthcare",
    partner: "Google Cloud",
    summary: "Decouple critical legacy modules into cloud-native APIs with verified parity."
  },
  {
    title: "Executive BI & Semantic Layer",
    link: "/bi-and-visualization",
    duration: "4 Weeks",
    capability: "Data",
    industry: "Retail",
    partner: "Google Cloud",
    summary: "Unify revenue, margin, and inventory KPIs into one trusted executive reporting layer."
  }
];

export const PACKAGED_OFFERS_BY_SLUG = {
  "ai-readiness-assessment": {
    eyebrow: "PACKAGED OFFER · 2 WEEKS",
    title: "AI Readiness Assessment.",
    titleAccent: "Know where you stand before spending.",
    description:
      "A two-week structured diagnostic across data, architecture, security, and business workflows—delivering a prioritised AI roadmap and readiness scorecard.",
    deliverables: [
      { number: "01", title: "7-Dimension Maturity Score", detail: "Objective baseline across data, infra, security, governance, and team skills." },
      { number: "02", title: "Top 3–5 Use Cases Ranked", detail: "Scored by commercial value, technical feasibility, and time-to-production." },
      { number: "03", title: "Reference Architecture", detail: "Cloud, model, retrieval, and guardrail design tailored to your security posture." },
      { number: "04", title: "Governance & Risk Matrix", detail: "Human sign-off gates and compliance controls mapped to each use case." },
      { number: "05", title: "90-Day Execution Plan", detail: "Resourcing, cost forecast, and milestone criteria ready for leadership sign-off." }
    ],
    quote: "Clarity in two weeks prevents six months of stalled AI pilots.",
    whoFor:
      "CTOs, CDOs, and operational leaders who have executive mandate for AI but need an objective architectural and commercial starting point.",
    planTitle: "HOW THE TWO WEEKS RUN",
    planSteps: [
      { window: "DAYS 1–3", title: "Stakeholder & Systems Discovery", detail: "Interview business & tech owners; inspect data sources and cloud boundaries." },
      { window: "DAYS 4–6", title: "Readiness & Risk Scoring", detail: "Evaluate infrastructure, access controls, and data quality against use-case needs." },
      { window: "DAYS 7–8", title: "Architecture & FinOps Modelling", detail: "Draft reference architecture and realistic build/run cost projections." },
      { window: "DAYS 9–10", title: "Executive Readout & Roadmap", detail: "Present ranked opportunities, architecture blueprint, and next-step scope." }
    ],
    outcomes: [
      { outcome: "Prioritised AI Backlog", means: "Top use cases scored with clear ROI", measure: "Executive-approved #1 pilot" },
      { outcome: "Architecture Clarity", means: "Zero ambiguity on hosting, RAG, or security", measure: "Signed-off target blueprint" },
      { outcome: "Risk Control", means: "Governance gates defined upfront", measure: "100% alignment with InfoSec" }
    ]
  },
  "genai-prototype-in-30-days": {
    eyebrow: "PACKAGED OFFER · 30 DAYS",
    title: "GenAI Prototype in 30 Days.",
    titleAccent: "Prove a real workflow in production context.",
    description:
      "Go from concept to an evaluated, working Generative AI prototype wired into a sample of your real enterprise data—with accuracy benchmarks and security guardrails.",
    deliverables: [
      { number: "01", title: "Scoped Workflow Prototype", detail: "Working web/API interface connected to real documents or database records." },
      { number: "02", title: "Evaluation Dataset & Suite", detail: "Automated test prompts measuring groundedness, accuracy, and latency." },
      { number: "03", title: "Security & Access Controls", detail: "Deployed inside your cloud VPC with RBAC and PII filtering." },
      { number: "04", title: "Cost & Scale Telemetry", detail: "Real token cost per task and projection at enterprise volume." },
      { number: "05", title: "Production Hardening Plan", detail: "Clear scope and effort estimate to roll out organisation-wide." }
    ],
    quote: "Don't judge AI from vendor slides—judge it on your own data in 30 days.",
    whoFor:
      "Product and operations teams ready to test one high-value AI use case against real accuracy and cost metrics before committing full-year budget.",
    planTitle: "HOW THE 30 DAYS RUN",
    planSteps: [
      { window: "WEEK 1", title: "Data & Acceptance Criteria", detail: "Connect sample data, define golden eval questions, and stand up cloud sandbox." },
      { window: "WEEK 2", title: "Core Retrieval & Agent Build", detail: "Implement ingestion, chunking, prompt workflows, and citation links." },
      { window: "WEEK 3", title: "Guardrails & Eval Tuning", detail: "Run automated accuracy suites, tighten edge cases, and add human review UI." },
      { window: "WEEK 4", title: "Stakeholder Demo & Production Plan", detail: "Live user testing, cost report, and rollout recommendation." }
    ],
    outcomes: [
      { outcome: "Working Software", means: "Interactive prototype tested by real users", measure: "Live demo in Week 4" },
      { outcome: "Measured Accuracy", means: "Objective eval scores, not guesswork", measure: ">= 90% groundedness target" },
      { outcome: "Unit Economics", means: "Predictable inference cost per query", measure: "Verified cost model" }
    ]
  },
  "set-up-a-gcc-in-90-days": {
    eyebrow: "PACKAGED OFFER · 90 DAYS",
    title: "Set Up a GCC in 90 Days.",
    titleAccent: "Your dedicated engineering centre in India.",
    description:
      "Launch a structured, IP-owned Global Capability Centre across Hyderabad, Mohali, or Kochi—complete with vetted engineering pods, security compliance, and shared delivery cadence.",
    deliverables: [
      { number: "01", title: "GCC Operating Blueprint", detail: "Org structure, role mix, security posture, and governance cadence." },
      { number: "02", title: "Vetted Engineering Pods", detail: "Senior full-stack, AI, data, and QA engineers interviewed and approved by your leads." },
      { number: "03", title: "Secure Workspace & Access", detail: "Zero-trust networking, SSO/VPN integration, and SOC2-aligned tooling." },
      { number: "04", title: "Greenlight Delivery Standards", detail: "CI/CD, automated verification, and weekly sprint demos running cleanly." },
      { number: "05", title: "Full IP & Continuity Ownership", detail: "You own every repository, architectural artifact, and product roadmap." }
    ],
    quote: "Scale engineering capacity without sacrificing architectural control or retention.",
    whoFor:
      "Mid-market and enterprise leaders building long-term product, AI, and platform capacity without the 12-month overhead of incorporating alone.",
    planTitle: "HOW THE 90 DAYS RUN",
    planSteps: [
      { window: "DAYS 1–30", title: "Blueprint & Talent Pipeline", detail: "Lock role profiles, architecture context, security setup, and shortlist senior leads." },
      { window: "DAYS 31–60", title: "Pod Onboarding & First Sprints", detail: "Integrate engineers into your repos and rituals; ship initial production tickets." },
      { window: "DAYS 61–90", title: "Scale & Steady-State Velocity", detail: "Full pod cadence, KPI dashboards, and continuous capability handover." }
    ],
    outcomes: [
      { outcome: "Fast Ramp-Up", means: "Operational pods shipping within 90 days", measure: "First production releases by Day 60" },
      { outcome: "High Retention", means: "Embedded culture reduces vendor churn", measure: "Long-lived product context" },
      { outcome: "100% IP Ownership", means: "Code, docs, and roadmap stay yours", measure: "Zero lock-in" }
    ]
  },
  "rpa-pilot-in-6-weeks": {
    eyebrow: "PACKAGED OFFER · 6 WEEKS",
    title: "RPA & Agentic Pilot in 6 Weeks.",
    titleAccent: "Automate repetitive back-office bottlenecks.",
    description:
      "Target one high-volume manual workflow—such as invoice reconciliation, order entry, or onboarding—and ship verified automation in six weeks.",
    deliverables: [
      { number: "01", title: "Process & Exception Map", detail: "Document happy paths, edge cases, and human sign-off rules." },
      { number: "02", title: "Production Automation Bot/Agent", detail: "Built on UiPath or Agentic Operations with resilient error handling." },
      { number: "03", title: "Human Approval Queue", detail: "Clean UI for staff to review flagged exceptions in seconds." },
      { number: "04", title: "ROI & Hours-Saved Report", detail: "Measured cycle-time reduction and error-rate improvement." }
    ],
    quote: "Free skilled operations staff from copy-paste bridges between legacy systems.",
    whoFor:
      "Finance, supply chain, and operations leaders looking for fast, measurable capacity relief.",
    planTitle: "HOW THE 6 WEEKS RUN",
    planSteps: [
      { window: "WEEKS 1–2", title: "Process Mapping & Access", detail: "Record workflows, credentials, and exception thresholds." },
      { window: "WEEKS 3–4", title: "Build & Exception Handling", detail: "Develop automation workflows and human-in-the-loop review gates." },
      { window: "WEEKS 5–6", title: "UAT, Production Go-Live & ROI", detail: "Shadow-run verification, production launch, and handover." }
    ],
    outcomes: [
      { outcome: "Cycle Time Reduction", means: "Tasks completed in seconds instead of hours", measure: "60–80% faster processing" },
      { outcome: "Higher Accuracy", means: "Eliminate manual transposition errors", measure: "Audit-logged every step" }
    ]
  }
};
