import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";
import ClientLogosSection from "../sections/ClientLogosSection";
import { useSiteData } from "../context/SiteContext";
import { SERVICE_PRACTICES } from "../data/servicesPagesData";
import { INDUSTRIES_LIST } from "../data/industriesPagesData";

const MILESTONES = [
  { year: "2007", text: "Founded as an engineering-first software consultancy in India." },
  { year: "2011", text: "Expanded enterprise web, mobile, and product engineering pods." },
  { year: "2015", text: "Established long-term digital transformation partnerships in Australia & US." },
  { year: "2018", text: "Launched dedicated cloud & DevSecOps practices across Azure and AWS." },
  { year: "2020", text: "Delivered zero-downtime telehealth and high-concurrency auction platforms." },
  { year: "2022", text: "Scaled multi-team Global Capability Centres across Hyderabad, Mohali, and Kochi." },
  { year: "2024", text: "Launched Enterprise AI, Data Lakehouse, and Agentic AI delivery practices." },
  { year: "2026", text: "Introduced Greenlight—combining AI velocity with independent verification and human sign-off." }
];

const AboutUsPage = () => {
  const { siteData } = useSiteData();
  const [activeTab, setActiveTab] = useState(0);

  const clientLogos = siteData?.clientLogos || [];
  const caseStudies = (siteData?.caseStudies || []).slice(0, 3);
  const whyBlocks = siteData?.homepage?.whySoftobiz?.blocks || [];

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        heroImage="/assets/about-hero.jpg"
        heroImageAlt="Softobiz global software engineering and digital transformation"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Company", to: "/about-us" },
          { label: "About Us" }
        ]}
        eyebrow="ABOUT SOFTOBIZ · SINCE 2007"
        title="Engineering that"
        titleAccent="lifts your P&L."
        description="For nearly two decades, Softobiz has helped ambitious enterprises design, modernise, and scale software, data platforms, and AI systems with direct engineering accountability."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "Explore Careers", to: "/careers" }}
        bullets={[
          "Founded in 2007 with global delivery hubs across India, Australia & the US",
          "Four integrated practices: AI, Data & Analytics, Cloud, and GCC",
          "Direct senior engineering access and 100% client IP retention"
        ]}
      />

      {/* 2. Trusted By Strip */}
      <ClientLogosSection eyebrow="TRUSTED BY LEADING ENTERPRISES" logos={clientLogos} />

      {/* 3. Our Story & Milestones */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
          <div className="space-y-4 lg:sticky lg:top-24">
            <span className="hp-eyebrow">OUR STORY</span>
            <h2 className="text-[32px] md:text-[40px] font-semibold leading-[1.2] text-white">
              Built on long-lived engineering partnerships.
            </h2>
            <p className="text-[15.5px] leading-[1.65] text-white/75">
              We started in 2007 with a simple conviction: great software comes from engineers who stay close to the business, understand operating constraints, and own outcomes beyond launch day.
            </p>
          </div>

          <div className="border-l border-white/15 pl-6 space-y-6">
            {MILESTONES.map((m) => (
              <div key={m.year} className="relative">
                <span className="font-mono text-sm font-bold text-[#00FEA8]">
                  {m.year}
                </span>
                <p className="text-[15px] text-white/80 mt-1">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Services Overview Tabs */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container space-y-8">
          <div className="max-w-[760px] space-y-3">
            <span className="hp-eyebrow">WHAT WE DO</span>
            <h2 className="text-[32px] md:text-[40px] font-semibold text-white">
              Four practices engineered to work together.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 items-start">
            <div className="space-y-2">
              {SERVICE_PRACTICES.map((p, idx) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left px-5 py-4 border transition-colors flex items-center justify-between ${
                    activeTab === idx
                      ? "bg-[#14141A] border-[#00FEA8] text-white"
                      : "bg-[#0D0D11] border-white/10 text-white/70 hover:border-white/30"
                  }`}
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-[#BE7BFF] mr-3">
                      {p.number}
                    </span>
                    <span className="font-semibold">{p.title}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#00FEA8]" />
                </button>
              ))}
            </div>

            <div className="bg-[#14141A] border border-white/10 border-l-2 border-l-[#AA00FF] p-8 space-y-4">
              <span className="font-mono text-xs font-bold text-[#00FEA8]">
                {SERVICE_PRACTICES[activeTab].tagline}
              </span>
              <h3 className="text-2xl font-semibold text-white">
                {SERVICE_PRACTICES[activeTab].title}
              </h3>
              <p className="text-[15.5px] leading-[1.65] text-white/80">
                {SERVICE_PRACTICES[activeTab].description}
              </p>
              <Link
                to={SERVICE_PRACTICES[activeTab].link}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00FEA8] hover:underline"
              >
                <span>Explore {SERVICE_PRACTICES[activeTab].title}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. By the Numbers + Industries Chips */}
      <section className="bg-[#101014] hp-dotted-bg hp-section border-b border-white/10">
        <div className="hp-container space-y-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { stat: "19+", label: "Years of software engineering" },
              { stat: "5", label: "Global hubs (AU · US · India)" },
              { stat: "4", label: "Integrated delivery practices" },
              { stat: "100%", label: "Client IP & roadmap ownership" }
            ].map((item) => (
              <div key={item.label} className="bg-[#080808] border border-white/10 p-6">
                <p className="text-3xl md:text-4xl font-bold text-[#00FEA8]">{item.stat}</p>
                <p className="text-xs text-white/70 mt-2">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <span className="hp-eyebrow">INDUSTRIES WE SERVE</span>
            <div className="flex flex-wrap gap-2.5">
              {INDUSTRIES_LIST.map((ind) => (
                <Link
                  key={ind.slug}
                  to={ind.link}
                  className="border border-white/15 bg-[#080808] px-4 py-2 text-sm text-white/85 hover:border-[#00FEA8] hover:text-[#00FEA8] transition-colors"
                >
                  {ind.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Impact & Why Softobiz */}
      <section id="impact" className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container space-y-12">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <span className="hp-eyebrow">MEASURED IMPACT</span>
                <h2 className="text-[30px] font-semibold text-white mt-2">
                  Client outcomes in production.
                </h2>
              </div>
              <Link
                to="/stories"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00FEA8] hover:underline"
              >
                <span>All stories</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {caseStudies.map((cs) => (
                <Link
                  key={cs.slug}
                  to={`/stories/${cs.slug}`}
                  className="bg-[#14141A] border border-white/10 hover:border-[#BE7BFF] p-6 space-y-3 transition-colors"
                >
                  <p className="text-xs font-bold uppercase text-white/55">{cs.clientName}</p>
                  <p className="text-3xl font-bold text-[#00FEA8]">{cs.metricValue}</p>
                  <h3 className="text-lg font-semibold text-white">{cs.title}</h3>
                  <p className="text-xs text-white/70">{cs.shortDescription}</p>
                </Link>
              ))}
            </div>
          </div>

          {whyBlocks.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
              {whyBlocks.map((b, i) => (
                <div key={i} className="bg-[#14141A] border border-white/10 p-6 space-y-2.5">
                  <span className="font-mono text-xs font-bold text-[#00FEA8]">
                    {b.number}
                  </span>
                  <h3 className="text-xl font-semibold text-white">{b.title}</h3>
                  <p className="text-sm leading-[1.55] text-white/75">{b.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. Bottom Split CTA */}
      <CloseCtaSection
        eyebrow="PARTNER WITH US"
        heading="Ready to build with engineers close to your business?"
        description="Speak with our team about launching a scoped initiative or dedicated capability centre."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "Explore Open Roles", to: "/careers" }}
        showQuickForm
      />
    </PageShell>
  );
};

export default AboutUsPage;
