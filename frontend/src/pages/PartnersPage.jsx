import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";

const PLATFORMS = [
  {
    number: "01",
    name: "Microsoft Azure & AI Foundry",
    focus: "Enterprise cloud, OpenAI services, Power BI & identity",
    detail: "Deep expertise across AKS, Azure Data Factory, Entra ID governance, and secure Azure OpenAI deployments.",
    link: "/service-cloud"
  },
  {
    number: "02",
    name: "Amazon Web Services (AWS)",
    focus: "High-concurrency platforms, Bedrock & serverless",
    detail: "Production architectures built with EKS, Lambda, Bedrock guardrails, and FinOps optimisation.",
    link: "/cloud-optimization"
  },
  {
    number: "03",
    name: "Google Cloud Platform",
    focus: "BigQuery, Vertex AI & modern GKE workloads",
    detail: "Real-time data pipelines, Gemini integrations, and globally distributed Kubernetes clusters.",
    link: "/data-and-cloud-transformation"
  },
  {
    number: "04",
    name: "Databricks",
    focus: "Lakehouse architecture, Unity Catalog & ML",
    detail: "Governed medallion pipelines, Mosaic AI, and unified analytics across enterprise estates.",
    link: "/infrastructure-and-platforms"
  },
  {
    number: "05",
    name: "Salesforce",
    focus: "CRM integrations, Service Cloud & Agentforce",
    detail: "Clean ERP-to-CRM data sync, custom portals, and supervised AI service desk workflows.",
    link: "/greenlight-enterprise"
  },
  {
    number: "06",
    name: "UiPath",
    focus: "Enterprise RPA & agentic process orchestration",
    detail: "Combine deterministic UI automation with agentic exception handling and human approval queues.",
    link: "/rpa-pilot-in-6-weeks"
  }
];

const PartnersPage = () => {
  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Company", to: "/about-us" },
          { label: "Partners" }
        ]}
        eyebrow="ENTERPRISE TECHNOLOGY PLATFORMS"
        title="Cloud, data, and"
        titleAccent="automation ecosystems."
        description="We build inside the platforms enterprises already trust—combining certified engineering depth across Microsoft, AWS, Google Cloud, Databricks, Salesforce, and UiPath."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "Browse Solutions Catalog", to: "/solutions-catalog" }}
        bullets={[
          "Solutions deployed cleanly inside your own cloud accounts",
          "Vendor-neutral architectural advice grounded in total cost of ownership",
          "No proprietary lock-in—every foundation stays yours"
        ]}
      />

      {/* 2. How We Select Platforms */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
          <div className="space-y-3">
            <span className="hp-eyebrow">HOW WE SELECT PLATFORMS</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
              Fit your existing estate before adding new tools.
            </h2>
          </div>
          <p className="text-[16px] leading-[1.65] text-white/75">
            Enterprises rarely suffer from a shortage of software vendors. We help you get maximum leverage from the cloud, data, and CRM platforms you already pay for—introducing specialised tools only where they clearly close an architectural gap.
          </p>
        </div>
      </section>

      {/* 3. The Platforms We Build On */}
      <section id="platforms" className="bg-[#080808] hp-dotted-bg hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 space-y-3">
            <span className="hp-eyebrow">THE PLATFORMS WE BUILD ON</span>
            <h2 className="text-[32px] md:text-[40px] font-semibold text-white">
              Six core partner ecosystems.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PLATFORMS.map((p) => (
              <Link
                key={p.number}
                to={p.link}
                className="group bg-[#14141A] border border-white/10 hover:border-[#00FEA8] transition-colors p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <span className="font-mono text-sm font-bold text-[#00FEA8]">{p.number}</span>
                  <h3 className="text-xl font-semibold text-white">{p.name}</h3>
                  <p className="text-xs font-semibold text-[#BE7BFF]">{p.focus}</p>
                  <p className="text-sm leading-[1.6] text-white/75">{p.detail}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white group-hover:text-[#00FEA8]">
                  <span>Explore capability</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Architectural Principles */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { number: "01", title: "Ownership stays clear", detail: "Cloud accounts, model gateways, and repositories remain 100% under your organisation's control." },
              { number: "02", title: "Decisions remain revisitable", detail: "Clean API and abstraction boundaries prevent lock-in to any single LLM or vendor runtime." },
              { number: "03", title: "Security scales uniformly", detail: "Identity, encryption, and audit logging follow your enterprise InfoSec standards across every tool." }
            ].map((pr) => (
              <div key={pr.number} className="bg-[#080808] border border-white/10 p-7 space-y-2.5">
                <span className="font-mono text-xs font-bold text-[#BE7BFF]">{pr.number}</span>
                <h3 className="text-xl font-semibold text-white">{pr.title}</h3>
                <p className="text-sm leading-[1.6] text-white/75">{pr.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <CloseCtaSection
        eyebrow="PLATFORM ENGINEERING"
        heading="Building on Azure, AWS, GCP, or Databricks?"
        description="Speak with our certified architects to align your platform roadmap."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "View Solutions Catalog", to: "/solutions-catalog" }}
      />
    </PageShell>
  );
};

export default PartnersPage;
