import { useState } from "react";
import { ArrowRight, Plus, RotateCcw } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";
import { CATALOG_OFFERS, GREENLIGHT_TRACKS } from "../data/solutionsPagesData";

const CAPABILITIES = ["All", "AI", "Data", "Cloud", "Automation", "GCC"];
const INDUSTRIES = ["All", "Banking", "Healthcare", "Retail", "Technology", "Automotive", "Media"];
const PARTNERS = ["All", "Microsoft", "AWS", "Google Cloud", "Databricks", "Salesforce", "UiPath"];

const CATALOG_FAQS = [
  {
    question: "Are packaged offers fixed-scope?",
    answer:
      "Each offer has a clear timeframe, deliverables, and entry criteria—adapted to your environment and systems of record before kickoff."
  },
  {
    question: "Can we combine a packaged offer with our internal engineering team?",
    answer:
      "Yes. Your engineers, product owners, and InfoSec leads collaborate directly with our team at every checkpoint."
  },
  {
    question: "What happens after a 2-week or 30-day engagement finishes?",
    answer:
      "You keep all architectures, code, eval suites, and documentation—and can choose to scale into production with a dedicated pod or run internally."
  }
];

const SolutionsCatalogPage = () => {
  const navigate = useNavigate();
  const [capability, setCapability] = useState("All");
  const [industry, setIndustry] = useState("All");
  const [partner, setPartner] = useState("All");
  const [openFaq, setOpenFaq] = useState(0);

  const filteredOffers = CATALOG_OFFERS.filter((offer) => {
    if (capability !== "All" && offer.capability !== capability) return false;
    if (industry !== "All" && offer.industry !== industry) return false;
    if (partner !== "All" && offer.partner !== partner) return false;
    return true;
  });

  const resetFilters = () => {
    setCapability("All");
    setIndustry("All");
    setPartner("All");
  };

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Solutions", to: "/ai-greenlight" },
          { label: "Solutions Catalog" }
        ]}
        eyebrow="SOLUTIONS CATALOG"
        title="Defined-scope"
        titleAccent="technology solutions."
        description="Explore our three Greenlight solution families and time-boxed packaged offers—filtered by capability, industry, and technology partner."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "Take Readiness Scorecard", to: "/insights/agentic-ai-readiness-scorecard" }}
        bullets={[
          "Time-boxed packaged offers from 2 weeks to 90 days",
          "Clear deliverables, acceptance criteria, and architecture outputs",
          "Native delivery across Microsoft, AWS, Google Cloud, Databricks, Salesforce & UiPath"
        ]}
      />

      {/* 2. Greenlight Solution Family */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 space-y-3">
            <span className="hp-eyebrow">THE GREENLIGHT SOLUTION FAMILY</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
              Three core tracks built around human verification.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {GREENLIGHT_TRACKS.map((track) => (
              <Link
                key={track.slug}
                to={track.link}
                className="group bg-[#080808] border border-white/10 hover:border-[#00FEA8] transition-colors p-7 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00FEA8]">
                    {track.eyebrow}
                  </span>
                  <h3 className="text-2xl font-semibold text-white">{track.title}</h3>
                  <p className="text-sm leading-[1.6] text-white/75">{track.summary}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#BE7BFF] group-hover:text-[#00FEA8]">
                  <span>Explore track</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Packaged Catalog */}
      <section id="catalog" className="bg-[#080808] hp-dotted-bg hp-section border-b border-white/10">
        <div className="hp-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="hp-eyebrow">THE PACKAGED CATALOG</span>
              <h2 className="text-[32px] md:text-[40px] font-semibold text-white">
                Filter scoped engagements.
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#00FEA8]">
                {filteredOffers.length} of {CATALOG_OFFERS.length} offers shown
              </span>
              {(capability !== "All" || industry !== "All" || partner !== "All") && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white border border-white/15 px-3 py-1.5"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Filter Groups */}
          <div className="bg-[#14141A] border border-white/10 p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-24 text-[11px] font-bold uppercase tracking-[0.12em] text-[#BE7BFF]">
                Capability
              </span>
              {CAPABILITIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCapability(c)}
                  className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                    capability === c
                      ? "bg-[#AA00FF] border-[#AA00FF] text-white"
                      : "bg-[#080808] border-white/15 text-white/70 hover:border-[#BE7BFF]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="w-24 text-[11px] font-bold uppercase tracking-[0.12em] text-[#BE7BFF]">
                Industry
              </span>
              {INDUSTRIES.map((ind) => (
                <button
                  key={ind}
                  type="button"
                  onClick={() => setIndustry(ind)}
                  className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                    industry === ind
                      ? "bg-[#AA00FF] border-[#AA00FF] text-white"
                      : "bg-[#080808] border-white/15 text-white/70 hover:border-[#BE7BFF]"
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="w-24 text-[11px] font-bold uppercase tracking-[0.12em] text-[#BE7BFF]">
                Partner
              </span>
              {PARTNERS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPartner(p)}
                  className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                    partner === p
                      ? "bg-[#AA00FF] border-[#AA00FF] text-white"
                      : "bg-[#080808] border-white/15 text-white/70 hover:border-[#BE7BFF]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Filtered Offer Cards */}
          {filteredOffers.length === 0 ? (
            <div className="bg-[#14141A] border border-white/10 p-10 text-center space-y-3">
              <p className="text-white/75">No packaged offers match that exact filter combination.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="hp-btn hp-btn--secondary"
              >
                Show all {CATALOG_OFFERS.length} offers
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOffers.map((offer) => (
                <Link
                  key={offer.title}
                  to={offer.link}
                  className="group bg-[#14141A] border border-white/10 hover:border-[#00FEA8] transition-colors p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="text-[#00FEA8] font-bold uppercase">
                        {offer.capability} · {offer.duration}
                      </span>
                      <span className="text-white/50">{offer.partner}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white group-hover:text-[#00FEA8] transition-colors">
                      {offer.title}
                    </h3>
                    <p className="text-sm leading-[1.55] text-white/75">{offer.summary}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-[11px] uppercase tracking-wider text-white/50">
                      {offer.industry}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE7BFF] group-hover:text-[#00FEA8]">
                      <span>View offer</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Light FAQ */}
      <section className="bg-[#F6F1E4] text-[#06211A] hp-section">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
          <div className="flex flex-col gap-4">
            <span className="hp-eyebrow hp-eyebrow--light">QUESTIONS, ANSWERED</span>
            <h2 className="text-[32px] font-semibold leading-[1.2] text-[#06211A]">
              How packaged offers work.
            </h2>
            <button
              type="button"
              onClick={() => navigate("/contact-us")}
              className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#8800CC] hover:underline w-fit"
            >
              <span>Request custom scope</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="border-t border-x border-[#06211A]/15">
            {CATALOG_FAQS.map((faq, idx) => {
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
        eyebrow="START WITH A PACKAGED OFFER"
        heading="Need help choosing the right starting engagement?"
        description="Tell us your timeline and target outcome—we will recommend the right offer or custom scope."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "Explore Greenlight", to: "/ai-greenlight" }}
      />
    </PageShell>
  );
};

export default SolutionsCatalogPage;
