import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";
import { INDUSTRIES_BY_SLUG, INDUSTRIES_LIST } from "../data/industriesPagesData";
import { useSiteData } from "../context/SiteContext";

const IndustryDetailPage = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { siteData } = useSiteData();
  const [openFaq, setOpenFaq] = useState(0);

  const slug = pathname.replace(/^\/+|\/+$/g, "");
  const industry = INDUSTRIES_BY_SLUG[slug] || INDUSTRIES_LIST[0];

  const proofCase =
    (siteData?.caseStudies || []).find((c) => c.slug === industry.proofSlug) ||
    (siteData?.caseStudies || [])[0];

  const otherIndustries = INDUSTRIES_LIST.filter((i) => i.slug !== industry.slug).slice(0, 3);

  const faqs = [
    {
      question: `How does Softobiz start engagements in ${industry.title}?`,
      answer:
        "We begin with a focused discovery around your operating bottlenecks, legacy systems, and data estate—scoping a practical first milestone with measurable acceptance criteria."
    },
    {
      question: "Can you integrate with our existing ERP, POS, or EHR systems?",
      answer:
        "Yes. Our teams build clean integration and reconciliation layers around established enterprise systems so you can modernise customer experiences without high-risk big-bang rewrites."
    },
    {
      question: "How do you keep delivery aligned with our internal teams?",
      answer:
        "Your product and engineering leads retain full control of priorities and IP, working directly with our dedicated engineers under Greenlight verification gates."
    }
  ];

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        heroImage="/assets/industries-hero.jpg"
        heroImageAlt={industry.title}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Industries", to: "/industries" },
          { label: industry.title }
        ]}
        eyebrow={industry.title.toUpperCase()}
        title={industry.heroTitle}
        titleAccent={industry.heroAccent}
        description={industry.shortDescription}
        primaryCta={{ label: "Discuss your roadmap", to: "/contact-us" }}
        secondaryCta={{ label: "All industries", to: "/industries" }}
        bullets={industry.bullets}
      />

      {/* 2. Industry Priorities */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 flex flex-col gap-3">
            <span className="hp-eyebrow">INDUSTRY PRIORITIES</span>
            <h2 className="text-[32px] md:text-[40px] font-semibold text-white">
              What engineering leaders solve first.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {industry.priorities.map((p) => (
              <div
                key={p.number}
                className="bg-[#080808] border border-white/10 p-7 space-y-3"
              >
                <span className="font-mono text-sm font-bold text-[#00FEA8]">
                  {p.number}
                </span>
                <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                <p className="text-sm leading-[1.6] text-white/75">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How We Help */}
      <section id="help" className="bg-[#080808] hp-dotted-bg hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 flex flex-col gap-3">
            <span className="hp-eyebrow">HOW WE HELP</span>
            <h2 className="text-[32px] md:text-[40px] font-semibold text-white">
              Connected capabilities built for {industry.title.toLowerCase()}.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industry.capabilities.map((cap) => (
              <Link
                key={cap.number}
                to={cap.link}
                className="group bg-[#14141A] border border-white/10 hover:border-[#00FEA8] transition-colors p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="font-mono text-xs font-bold text-[#BE7BFF] group-hover:text-[#00FEA8]">
                    {cap.number}
                  </span>
                  <h3 className="text-[20px] font-semibold text-white">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-[1.55] text-white/75">
                    {cap.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#BE7BFF] group-hover:text-[#00FEA8]">
                  <span>Explore service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Proof */}
      {proofCase && (
        <section className="bg-[#101014] hp-section border-b border-white/10">
          <div className="hp-container">
            <div className="bg-[#080808] border border-white/10 border-l-2 border-l-[#AA00FF] p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
              <div className="space-y-4">
                <span className="hp-eyebrow">PROOF</span>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
                  {proofCase.clientName} · {proofCase.categoryTag}
                </p>
                <h3 className="text-[28px] font-semibold text-white">
                  {proofCase.title}
                </h3>
                <p className="text-[15.5px] leading-[1.6] text-white/75">
                  {proofCase.shortDescription}
                </p>
                <Link
                  to={`/stories/${proofCase.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#00FEA8] hover:underline"
                >
                  <span>Read the case study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="bg-[#14141A] border border-white/10 p-6">
                <p className="text-[40px] font-bold text-[#00FEA8] leading-none">
                  {proofCase.metricValue}
                </p>
                <p className="text-sm text-white/75 mt-2">
                  {proofCase.metricLabel}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. In Practice Workflow */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 flex flex-col gap-3">
            <span className="hp-eyebrow">IN PRACTICE</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
              How software runs across the workflow.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {industry.workflowSteps.map((w, idx) => (
              <div
                key={idx}
                className="bg-[#080808] border border-white/10 border-t-2 border-t-[#00FEA8] p-6 space-y-3"
              >
                <span className="font-mono text-[11px] font-bold text-[#00FEA8]">
                  {w.step}
                </span>
                <h3 className="text-xl font-semibold text-white">{w.title}</h3>
                <p className="text-sm leading-[1.6] text-white/75">{w.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Domain Assurance + Embedded Team Bridge */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-[#14141A] border border-white/10 p-8 space-y-4">
            <span className="hp-eyebrow">{industry.assuranceEyebrow}</span>
            <h3 className="text-2xl font-semibold text-white">
              {industry.assuranceHeading}
            </h3>
            <p className="text-[15px] leading-[1.65] text-white/75">
              {industry.assuranceCopy}
            </p>
          </div>

          <div className="bg-[#14141A] border border-white/10 p-8 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="hp-eyebrow">WHY AN EMBEDDED TEAM</span>
              <h3 className="text-2xl font-semibold text-white">
                Continuity beats short-term staffing.
              </h3>
              <p className="text-[15px] leading-[1.65] text-white/75">
                Our Global Capability Centre model keeps domain context inside dedicated engineering squads that grow with your platform.
              </p>
            </div>
            <Link
              to="/service-gcc"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#BE7BFF] hover:text-[#00FEA8]"
            >
              <span>Explore our GCC model</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Other Industries */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl font-semibold text-white">Explore other industries</h2>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00FEA8] hover:underline"
            >
              <span>All 7 industries</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherIndustries.map((other) => (
              <Link
                key={other.slug}
                to={other.link}
                className="bg-[#080808] border border-white/10 hover:border-[#BE7BFF] p-5 space-y-2 transition-colors"
              >
                <span className="font-mono text-xs text-[#BE7BFF]">{other.number}</span>
                <h3 className="text-lg font-semibold text-white">{other.title}</h3>
                <p className="text-xs text-white/65">{other.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Light FAQ */}
      <section className="bg-[#F6F1E4] text-[#06211A] hp-section">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
          <div className="flex flex-col gap-4">
            <span className="hp-eyebrow hp-eyebrow--light">QUESTIONS, ANSWERED</span>
            <h2 className="text-[32px] font-semibold leading-[1.2] text-[#06211A]">
              Common questions in {industry.title.toLowerCase()}.
            </h2>
            <button
              type="button"
              onClick={() => navigate("/contact-us")}
              className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#8800CC] hover:underline w-fit"
            >
              <span>Ask something else</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="border-t border-x border-[#06211A]/15">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border-b border-[#06211A]/15">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 px-6 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[17px] font-semibold text-[#06211A]">
                      {faq.question}
                    </span>
                    <Plus
                      className={`w-5 h-5 shrink-0 text-[#8800CC] transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-[15px] leading-[1.6] text-[#333333]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Bottom CTA */}
      <CloseCtaSection
        eyebrow="NEXT STEPS"
        heading={`Start a conversation on ${industry.title.toLowerCase()}.`}
        description="Speak with our engineering leads about modernising your core platforms or launching an AI initiative."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "Explore All Industries", to: "/industries" }}
      />
    </PageShell>
  );
};

export default IndustryDetailPage;
