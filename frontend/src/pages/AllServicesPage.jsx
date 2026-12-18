import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";
import { ALL_SERVICE_GROUPS, SERVICE_PRACTICES } from "../data/servicesPagesData";
import { useSiteData } from "../context/SiteContext";

const ALL_SERVICES_FAQS = [
  {
    question: "How are Softobiz's four practices connected?",
    answer:
      "Artificial Intelligence, Data & Analytics, Cloud & Platform Engineering, and Global Capability Centres share common engineering standards and governance under Greenlight—so an AI initiative never stalls because data or cloud platforms lag behind."
  },
  {
    question: "Can we start with a single scoped engagement before scaling?",
    answer:
      "Yes. Most clients begin with a focused packaged offer—such as an AI Readiness Assessment, a 30-day GenAI Prototype, or a single dedicated delivery pod—and expand as outcomes are proven."
  },
  {
    question: "How do you maintain quality when using AI in software delivery?",
    answer:
      "Every change goes through Greenlight's three gates: AI-assisted proposal, independent automated verification (tests, security, impact mapping), and formal human approval before release."
  },
  {
    question: "Do you work with our existing cloud and data platforms?",
    answer:
      "Yes. We build natively on Microsoft Azure, AWS, Google Cloud, Databricks, Snowflake, Salesforce, and UiPath within your own accounts and security boundaries."
  }
];

const AllServicesPage = () => {
  const navigate = useNavigate();
  const { siteData } = useSiteData();
  const [openFaq, setOpenFaq] = useState(0);

  const featuredCase = (siteData?.caseStudies || [])[0];

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        heroImage="/assets/services-hero.jpg"
        heroImageAlt="Softobiz enterprise AI and cloud engineering services"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "All Services" }
        ]}
        eyebrow="ALL SERVICES"
        title="Enterprise technology and"
        titleAccent="engineering services."
        description="Four connected practices—Artificial Intelligence, Data & Analytics, Cloud & Platform Engineering, and Global Capability Centres—designed to move critical software from ambition into reliable production."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "Explore Greenlight", to: "/ai-greenlight" }}
        bullets={[
          "Clear practice ownership from architecture to production SLA",
          "Reusable foundations across AI, data pipelines, and cloud security",
          "Direct collaboration with senior engineers and dedicated pods"
        ]}
      />

      {/* 2. Why It Is Organised This Way */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-start">
          <div className="flex flex-col gap-4">
            <span className="hp-eyebrow">WHY IT IS ORGANISED THIS WAY</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold leading-[1.2] text-white">
              Enterprise software fails in the seams between teams.
            </h2>
          </div>
          <div className="space-y-4 text-[16px] leading-[1.65] text-white/75">
            <p>
              AI pilots stall when data pipelines are unreliable. Cloud migrations run over budget when application architecture is left untouched. And offshore teams lose momentum when context disappears every quarter.
            </p>
            <p>
              We structure our engineering around four tightly connected practices so strategy, foundations, execution, and long-term capability reinforce each other from day one.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Statement Divider */}
      <section className="bg-[#080808] border-b border-white/10 py-14">
        <div className="hp-container">
          <p className="text-[24px] md:text-[34px] font-semibold leading-[1.25] text-white max-w-[920px]">
            Clear accountability matters most{" "}
            <span className="text-[#00FEA8]">where the practices meet.</span>
          </p>
        </div>
      </section>

      {/* 4. The Four Practices */}
      <section id="practices" className="bg-[#101014] hp-dotted-bg hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[780px] mb-12 flex flex-col gap-4">
            <span className="hp-eyebrow">THE FOUR PRACTICES</span>
            <h2 className="text-[32px] md:text-[42px] font-semibold leading-[1.2] text-white">
              Start with the capability you need.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICE_PRACTICES.map((practice) => (
              <article
                key={practice.slug}
                className="bg-[#080808] border border-white/10 hover:border-[#00FEA8] transition-colors p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-[#BE7BFF]">
                      {practice.number}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00FEA8]">
                      {practice.tagline}
                    </span>
                  </div>
                  <h3 className="text-[26px] font-semibold text-white">
                    {practice.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-white/75">
                    {practice.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {practice.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[11.5px] bg-[#14141A] border border-white/10 px-2.5 py-1 text-white/70"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <Link
                    to={practice.link}
                    className="inline-flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#00FEA8] hover:underline"
                  >
                    <span>EXPLORE PRACTICE</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Every Service Directory */}
      <section id="index" className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[780px] mb-12 flex flex-col gap-4">
            <span className="hp-eyebrow">EVERY SERVICE</span>
            <h2 className="text-[32px] md:text-[42px] font-semibold leading-[1.2] text-white">
              Complete service directory.
            </h2>
          </div>

          <div className="space-y-12">
            {ALL_SERVICE_GROUPS.map((group) => (
              <div key={group.practice} className="border-t border-white/10 pt-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <h3 className="text-[22px] font-semibold text-white">
                    {group.practice}
                  </h3>
                  <Link
                    to={group.practiceLink}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#BE7BFF] hover:text-[#00FEA8]"
                  >
                    <span>Practice Overview</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.items.map((item) => (
                    <Link
                      key={item.link}
                      to={item.link}
                      className="group bg-[#14141A] border border-white/10 hover:border-[#BE7BFF] p-5 flex flex-col justify-between gap-3 transition-colors"
                    >
                      <div>
                        <h4 className="text-[17px] font-semibold text-white group-hover:text-[#00FEA8] transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-[13.5px] leading-[1.55] text-white/70 mt-1.5">
                          {item.summary}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE7BFF] group-hover:text-[#00FEA8]">
                        <span>View service</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Proof */}
      {featuredCase && (
        <section className="bg-[#101014] hp-section border-b border-white/10">
          <div className="hp-container">
            <div className="bg-[#080808] border border-white/10 border-l-2 border-l-[#00FEA8] p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
              <div className="space-y-4">
                <span className="hp-eyebrow">PROOF IN PRODUCTION</span>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
                  {featuredCase.clientName} · {featuredCase.categoryTag}
                </p>
                <h3 className="text-[28px] font-semibold text-white">
                  {featuredCase.title}
                </h3>
                <p className="text-[15.5px] leading-[1.6] text-white/75">
                  {featuredCase.shortDescription}
                </p>
                <button
                  type="button"
                  onClick={() => navigate(`/stories/${featuredCase.slug}`)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#00FEA8] hover:underline"
                >
                  <span>Read full case study</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="bg-[#14141A] border border-white/10 p-6">
                <p className="text-[44px] font-bold text-[#00FEA8] leading-none">
                  {featuredCase.metricValue}
                </p>
                <p className="text-sm text-white/75 mt-2">
                  {featuredCase.metricLabel}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. Light FAQ */}
      <section className="bg-[#F6F1E4] text-[#06211A] hp-section">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
          <div className="flex flex-col gap-4">
            <span className="hp-eyebrow hp-eyebrow--light">QUESTIONS, ANSWERED</span>
            <h2 className="text-[32px] md:text-[40px] font-semibold leading-[1.2] text-[#06211A]">
              Common questions on our services.
            </h2>
            <button
              type="button"
              onClick={() => navigate("/how-we-deliver")}
              className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#8800CC] hover:underline w-fit"
            >
              <span>See how we deliver</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="border-t border-x border-[#06211A]/15">
            {ALL_SERVICES_FAQS.map((faq, idx) => {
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

      {/* 8. Bottom Split CTA */}
      <CloseCtaSection
        eyebrow="START WITH THE RIGHT PRACTICE"
        heading="Not sure which service fits first?"
        description="Tell us what you are trying to ship or modernise. We will recommend a practical starting scope across AI, data, cloud, or a dedicated pod."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "Browse Packaged Offers", to: "/solutions-catalog" }}
        showQuickForm
      />
    </PageShell>
  );
};

export default AllServicesPage;
