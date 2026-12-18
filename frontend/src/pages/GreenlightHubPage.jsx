import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";
import { CATALOG_OFFERS, GREENLIGHT_TRACKS } from "../data/solutionsPagesData";

const GREENLIGHT_FAQS = [
  {
    question: "What is Greenlight?",
    answer:
      "Greenlight is Softobiz's governed AI delivery and operations framework. Across software engineering, enterprise AI, and operations, an agent proposes work, an independent verifier checks evidence against rules, and a human holds the final approval gate."
  },
  {
    question: "Is Greenlight a standalone software tool we have to buy?",
    answer:
      "No. Greenlight is an engineering architecture and operating model embedded directly into your own repositories, cloud accounts, CI/CD pipelines, and workflows."
  },
  {
    question: "Which of the three Greenlight solutions should we start with?",
    answer:
      "Choose Applied Engineering to speed up software delivery safely, Intelligent Enterprise to deploy governed AI across internal systems, or Agentic Operations to automate multi-step back-office workflows."
  },
  {
    question: "How can we measure our readiness before starting?",
    answer:
      "Take our 3-minute Agentic AI Readiness Scorecard (10 questions across 5 dimensions) or engage our team for a 2-week AI Readiness Assessment."
  }
];

const GreenlightHubPage = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        heroImage="/assets/greenlight-hero.jpg"
        heroImageAlt="AI Greenlight precision engineering core"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Solutions" }
        ]}
        eyebrow="GREENLIGHT · AI VELOCITY, HUMAN GREENLIGHT"
        title="AI velocity."
        titleAccent="Human greenlight."
        description="Build software faster, bring governed AI into your enterprise, and run live operations with agents—under one verification model where an agent proposes, an independent verifier checks, and a person decides."
        primaryCta={{ label: "Take the Readiness Scorecard", to: "/insights/agentic-ai-readiness-scorecard" }}
        secondaryCta={{ label: "Browse Packaged Offers", to: "/solutions-catalog" }}
        bullets={[
          "Applied Engineering for AI-accelerated SDLC with verified merges",
          "Intelligent Enterprise for governed AI wired into systems of record",
          "Agentic Operations for supervised multi-step back-office automation"
        ]}
      />

      {/* 2. Why This Exists */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
          <div className="space-y-4">
            <span className="hp-eyebrow">WHY THIS EXISTS</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold leading-[1.2] text-white">
              Speed without verification creates expensive technical and compliance debt.
            </h2>
          </div>
          <div className="space-y-4 text-[16px] leading-[1.65] text-white/75">
            <p>
              Most AI initiatives fail at the handoff to production: code generated without tests, chatbots that hallucinate over unpermissioned documents, or bots that fail silently on edge cases.
            </p>
            <p>
              Greenlight builds verification and human sign-off directly into the architecture so your teams capture AI speed without giving up engineering control.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Statement Divider */}
      <section className="bg-[#080808] border-b border-white/10 py-14">
        <div className="hp-container">
          <p className="text-[24px] md:text-[34px] font-semibold leading-[1.25] text-white max-w-[920px]">
            An agent proposes. An independent verifier checks.{" "}
            <span className="text-[#00FEA8]">A person decides.</span>
          </p>
        </div>
      </section>

      {/* 4. The Governance Spine */}
      <section id="principle" className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[780px] mb-10 space-y-3">
            <span className="hp-eyebrow">THE GOVERNANCE SPINE</span>
            <h2 className="text-[32px] md:text-[40px] font-semibold text-white">
              What a greenlight actually involves.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                number: "01",
                title: "Grounded Proposal",
                detail: "Every AI action carries structured specifications, citations, or impact maps rather than raw unverified output."
              },
              {
                number: "02",
                title: "Independent Verification",
                detail: "Automated checks—tests, security scans, parity rules, and policy filters—validate the proposal independently."
              },
              {
                number: "03",
                title: "Human Sign-Off",
                detail: "Designated engineering or operational owners review clear evidence and hold the final release decision."
              }
            ].map((item) => (
              <div key={item.number} className="bg-[#080808] border border-white/10 p-7 space-y-3">
                <span className="font-mono text-sm font-bold text-[#00FEA8]">{item.number}</span>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-[1.6] text-white/75">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Three Solutions */}
      <section id="layers" className="bg-[#14141A] hp-dotted-bg hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[780px] mb-12 space-y-3">
            <span className="hp-eyebrow">THREE SOLUTIONS</span>
            <h2 className="text-[32px] md:text-[42px] font-semibold text-white">
              One governance model across engineering, enterprise AI, and operations.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {GREENLIGHT_TRACKS.map((track) => (
              <article
                key={track.slug}
                className="bg-[#080808] border border-white/10 hover:border-[#BE7BFF] transition-colors p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00FEA8]">
                    {track.eyebrow}
                  </span>
                  <h3 className="text-2xl font-semibold text-white">{track.title}</h3>
                  <p className="text-[15px] leading-[1.6] text-white/75">{track.summary}</p>
                  <ul className="space-y-2 pt-2">
                    {track.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-white/65">
                        <span className="mt-1 h-1.5 w-1.5 bg-[#BE7BFF] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={track.link}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#BE7BFF] hover:text-[#00FEA8]"
                >
                  <span>Explore {track.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Measure the Work + Packaged Catalog Banner */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#14141A] border border-white/10 border-l-2 border-l-[#AA00FF] p-8 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
              MEASURE THE WORK
            </span>
            <h3 className="text-2xl font-semibold text-white">
              Agentic AI Readiness Scorecard
            </h3>
            <p className="text-sm leading-[1.6] text-white/75">
              Ten questions across five dimensions to pinpoint where your delivery, data, or governance setup needs strengthening.
            </p>
            <Link
              to="/insights/agentic-ai-readiness-scorecard"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#00FEA8] hover:underline"
            >
              <span>Take the 3-minute scorecard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-[#14141A] border border-white/10 border-l-2 border-l-[#00FEA8] p-8 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00FEA8]">
              EVERY PACKAGED OFFER
            </span>
            <h3 className="text-2xl font-semibold text-white">
              Explore {CATALOG_OFFERS.length} defined-scope engagements
            </h3>
            <p className="text-sm leading-[1.6] text-white/75">
              Filter packaged engagements by capability, industry, or cloud partner—from 2-week assessments to 90-day GCC launches.
            </p>
            <Link
              to="/solutions-catalog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#00FEA8]"
            >
              <span>Browse Solutions Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Light FAQ */}
      <section className="bg-[#F6F1E4] text-[#06211A] hp-section">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
          <div className="flex flex-col gap-4">
            <span className="hp-eyebrow hp-eyebrow--light">QUESTIONS, ANSWERED</span>
            <h2 className="text-[32px] font-semibold leading-[1.2] text-[#06211A]">
              Common questions on Greenlight.
            </h2>
            <button
              type="button"
              onClick={() => navigate("/contact-us")}
              className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#8800CC] hover:underline w-fit"
            >
              <span>Discuss your first use case</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="border-t border-x border-[#06211A]/15">
            {GREENLIGHT_FAQS.map((faq, idx) => {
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

      {/* 8. Close CTA */}
      <CloseCtaSection
        eyebrow="START WITH GREENLIGHT"
        heading="Define your first governed AI use case."
        description="Bring us a software delivery, enterprise AI, or operations challenge. We will help you scope the first milestone and verification checks."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "See How We Deliver", to: "/how-we-deliver" }}
      />
    </PageShell>
  );
};

export default GreenlightHubPage;
