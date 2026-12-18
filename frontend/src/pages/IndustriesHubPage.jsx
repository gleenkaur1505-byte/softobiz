import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";
import { INDUSTRIES_LIST } from "../data/industriesPagesData";
import { useSiteData } from "../context/SiteContext";

const INDUSTRIES_FAQS = [
  {
    question: "Why does Softobiz focus on seven core industries?",
    answer:
      "Deep domain context prevents costly architectural mistakes. Rather than spreading thinly across dozens of sectors, we focus where our teams have shipped production systems and reusable patterns—plus adjacent work in property, logistics, and public sector."
  },
  {
    question: "Do we need an industry-specific playbook before starting?",
    answer:
      "No. We start by understanding your operating constraints, legacy systems, and commercial goals, then adapt proven patterns from similar estates."
  },
  {
    question: "Can we see case studies from our sector?",
    answer:
      "Yes—browse our Stories directory to filter delivered case studies across commerce, quick service restaurants, healthcare, automotive, technology, and enterprise platforms."
  }
];

const IndustriesHubPage = () => {
  const navigate = useNavigate();
  const { siteData } = useSiteData();
  const [openFaq, setOpenFaq] = useState(0);

  const dbIndustries = siteData?.industries || [];

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        heroImage="/assets/industries-hero.jpg"
        heroImageAlt="Softobiz enterprise industry solutions"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Industries" }
        ]}
        eyebrow="INDUSTRIES WE SERVE"
        title="Industry expertise and"
        titleAccent="engineering services."
        description="We bring practical domain knowledge to the architectural decisions that shape your software—grounded in production platforms across seven core sectors."
        primaryCta={{ label: "Book a strategy call", to: "/contact-us" }}
        secondaryCta={{ label: "View client stories", to: "/stories" }}
        bullets={[
          "Production proof across QSR, retail, healthcare, automotive, SaaS, media & BFSI",
          "Architects who understand legacy ERPs, POS estates, and compliance rules",
          "Measurable business metrics tied directly to software delivery"
        ]}
      />

      {/* 2. Your Industry, Our Proof */}
      <section className="bg-[#101014] hp-dotted-bg hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[780px] mb-12 flex flex-col gap-4">
            <span className="hp-eyebrow">YOUR INDUSTRY, OUR PROOF</span>
            <h2 className="text-[32px] md:text-[42px] font-semibold leading-[1.2] text-white">
              Seven sectors where we ship in production.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_LIST.map((ind) => {
              const matchedDb = dbIndustries.find(
                (d) => d.slug === ind.slug || d.link === ind.link
              );
              return (
                <article
                  key={ind.slug}
                  className="bg-[#080808] border border-white/10 hover:border-[#00FEA8] transition-colors p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-[#BE7BFF]">
                        {ind.number}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#00FEA8]">
                        {ind.proofStat}
                      </span>
                    </div>
                    <h3 className="text-[23px] font-semibold text-white">
                      {matchedDb?.title || ind.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.6] text-white/75">
                      {matchedDb?.description || ind.shortDescription}
                    </p>
                  </div>

                  <div>
                    <Link
                      to={ind.link}
                      className="inline-flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#00FEA8] hover:underline"
                    >
                      <span>EXPLORE SECTOR</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Why This List Is Short */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
          <div className="space-y-4">
            <span className="hp-eyebrow">WHY THIS LIST IS SHORT</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold leading-[1.2] text-white">
              Depth beats a generic badge wall.
            </h2>
          </div>
          <div className="space-y-4 text-[16px] leading-[1.65] text-white/75">
            <p>
              Every industry above is backed by shipped systems, multi-year engineering partnerships, and measurable outcomes—not one-off prototypes.
            </p>
            <p>
              Alongside these seven core verticals, our teams have also delivered complex digital platforms in property, public sector procurement, and logistics.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Light FAQ */}
      <section className="bg-[#F6F1E4] text-[#06211A] hp-section">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
          <div className="flex flex-col gap-4">
            <span className="hp-eyebrow hp-eyebrow--light">QUESTIONS, ANSWERED</span>
            <h2 className="text-[32px] font-semibold leading-[1.2] text-[#06211A]">
              Working in your domain.
            </h2>
            <button
              type="button"
              onClick={() => navigate("/stories")}
              className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#8800CC] hover:underline w-fit"
            >
              <span>Browse client stories</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="border-t border-x border-[#06211A]/15">
            {INDUSTRIES_FAQS.map((faq, idx) => {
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

      {/* 5. CTA */}
      <CloseCtaSection
        eyebrow="START WITH YOUR INDUSTRY"
        heading="Bring us an operating challenge in your sector."
        description="Speak directly with an architect who knows your industry constraints and delivery realities."
        primaryCta={{ label: "Book a strategy call", to: "/contact-us" }}
        secondaryCta={{ label: "All client stories", to: "/stories" }}
      />
    </PageShell>
  );
};

export default IndustriesHubPage;
