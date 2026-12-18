import { useState } from "react";
import { ArrowRight, CheckCircle2, Plus } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";
import { GREENLIGHT_TRACKS } from "../data/solutionsPagesData";

const UNIT_OF_WORK_STEPS = [
  {
    id: "propose",
    label: "01 Agent proposes",
    badge: "TASK-4192 · PROPOSAL",
    summary: "Agent analyses repository context, produces a technical impact map, writes code diffs, and generates unit/integration tests."
  },
  {
    id: "verify",
    label: "02 Verifier checks",
    badge: "TASK-4192 · INDEPENDENT TWIN",
    summary: "Automated verifier runs tests, SAST security scans, schema contract checks, and flags any uncovered edge cases before review."
  },
  {
    id: "approve",
    label: "03 Human greenlights",
    badge: "TASK-4192 · ENGINEER SIGN-OFF",
    summary: "Senior engineer reviews the compact evidence pack—spec diff, risk score, and test proof—and approves merge with one click."
  }
];

const GreenlightTrackPage = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  const track =
    GREENLIGHT_TRACKS.find((t) => t.slug === slug) || GREENLIGHT_TRACKS[0];

  const [activeWorkStep, setActiveWorkStep] = useState(0);
  const [activeArchTab, setActiveArchTab] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      question: `How do teams adopt ${track.title}?`,
      answer:
        "We begin on one real product stream or enterprise workflow over 2–4 weeks so your team experiences verified velocity on live work before scaling."
    },
    {
      question: "Does this replace our existing engineering or security tools?",
      answer:
        "No. It integrates directly with GitHub/GitLab, Jira, CI/CD, your cloud VPC, and existing identity/security tooling."
    },
    {
      question: "Where do humans stay in the loop?",
      answer:
        "Humans hold formal approval on specifications, high-risk changes, exception queues, and production releases."
    }
  ];

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Solutions", to: "/ai-greenlight" },
          { label: track.title }
        ]}
        eyebrow={`GREENLIGHT · ${track.eyebrow}`}
        title={track.heroTitle}
        titleAccent={track.heroAccent}
        description={track.summary}
        primaryCta={{ label: "Discuss a pilot", to: "/contact-us" }}
        secondaryCta={{ label: "Greenlight Overview", to: "/ai-greenlight" }}
        bullets={track.bullets}
      />

      {/* 2A. Applied Engineering Specific Sections */}
      {track.slug === "greenlight-engineer" && (
        <>
          <section className="bg-[#101014] hp-section border-b border-white/10">
            <div className="hp-container">
              <div className="max-w-[760px] mb-8 space-y-3">
                <span className="hp-eyebrow">ONE UNIT OF WORK</span>
                <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
                  Inspect how a single task moves from prompt to verified merge.
                </h2>
              </div>

              <div className="bg-[#080808] border border-white/10 p-6 lg:p-8 space-y-6">
                <div className="flex flex-wrap gap-3">
                  {UNIT_OF_WORK_STEPS.map((st, idx) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setActiveWorkStep(idx)}
                      className={`px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] border transition-colors ${
                        activeWorkStep === idx
                          ? "bg-[#AA00FF] border-[#AA00FF] text-white"
                          : "bg-[#14141A] border-white/15 text-white/70 hover:border-[#BE7BFF]"
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>

                <div className="bg-[#14141A] border border-white/10 border-l-2 border-l-[#00FEA8] p-6 space-y-2">
                  <span className="font-mono text-xs font-bold text-[#00FEA8]">
                    {UNIT_OF_WORK_STEPS[activeWorkStep].badge}
                  </span>
                  <p className="text-[16px] leading-[1.6] text-white/85">
                    {UNIT_OF_WORK_STEPS[activeWorkStep].summary}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#080808] hp-section border-b border-white/10">
            <div className="hp-container">
              <div className="max-w-[760px] mb-10 space-y-3">
                <span className="hp-eyebrow">THE PROBLEM</span>
                <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
                  Why raw AI coding assistants stall at enterprise scale.
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {track.failureCards.map((fc) => (
                  <div key={fc.title} className="bg-[#14141A] border border-white/10 p-6 space-y-2.5">
                    <h3 className="text-lg font-semibold text-white">{fc.title}</h3>
                    <p className="text-sm leading-[1.55] text-white/70">{fc.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="mechanism" className="bg-[#101014] hp-section border-b border-white/10">
            <div className="hp-container">
              <div className="max-w-[760px] mb-10 space-y-3">
                <span className="hp-eyebrow">HOW IT WORKS</span>
                <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
                  Three governed layers &amp; three clear roles.
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {track.mechanism.map((m) => (
                  <div key={m.role} className="bg-[#080808] border border-white/10 p-7 space-y-3">
                    <span className="font-mono text-xs font-bold text-[#BE7BFF]">{m.role}</span>
                    <h3 className="text-2xl font-semibold text-[#00FEA8]">{m.verb}</h3>
                    <p className="text-sm leading-[1.6] text-white/75">{m.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* 2B. Intelligent Enterprise Specific Sections */}
      {track.slug === "greenlight-enterprise" && (
        <>
          <section id="embrace" className="bg-[#101014] hp-section border-b border-white/10">
            <div className="hp-container">
              <div className="max-w-[780px] mb-10 space-y-3">
                <span className="hp-eyebrow">REFERENCE ARCHITECTURE</span>
                <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
                  Explore the four layers of Intelligent Enterprise.
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 items-start">
                <div className="space-y-2">
                  {track.architectureTabs.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveArchTab(idx)}
                      className={`w-full text-left px-5 py-4 border transition-colors ${
                        activeArchTab === idx
                          ? "bg-[#14141A] border-[#00FEA8] text-white"
                          : "bg-[#080808] border-white/10 text-white/70 hover:border-white/30"
                      }`}
                    >
                      <span className="font-mono text-xs font-bold text-[#BE7BFF] block mb-1">
                        {tab.label}
                      </span>
                      <span className="text-sm font-semibold">{tab.title}</span>
                    </button>
                  ))}
                </div>

                <div className="bg-[#080808] border border-white/10 border-l-2 border-l-[#AA00FF] p-8 space-y-4">
                  <span className="font-mono text-xs font-bold text-[#00FEA8]">
                    LAYER {track.architectureTabs[activeArchTab].id}
                  </span>
                  <h3 className="text-2xl font-semibold text-white">
                    {track.architectureTabs[activeArchTab].title}
                  </h3>
                  <p className="text-[16px] leading-[1.65] text-white/80">
                    {track.architectureTabs[activeArchTab].description}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#080808] hp-section border-b border-white/10">
            <div className="hp-container">
              <div className="max-w-[760px] mb-10 space-y-3">
                <span className="hp-eyebrow">FOR THE PEOPLE ACCOUNTABLE FOR IT</span>
                <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
                  Protect, prove, and own your enterprise AI.
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {track.accountability.map((a) => (
                  <div key={a.label} className="bg-[#14141A] border border-white/10 p-7 space-y-3">
                    <span className="font-mono text-xs font-bold text-[#00FEA8]">{a.label}</span>
                    <h3 className="text-xl font-semibold text-white">{a.title}</h3>
                    <p className="text-sm leading-[1.6] text-white/75">{a.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* 2C. Agentic Operations Specific Sections */}
      {track.slug === "greenlight-operations" && (
        <>
          <section id="agents" className="bg-[#101014] hp-section border-b border-white/10">
            <div className="hp-container">
              <div className="max-w-[760px] mb-10 space-y-3">
                <span className="hp-eyebrow">AUTOMATION, BUT IT CAN THINK</span>
                <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
                  Rule-based automation vs. Agentic Operations.
                </h2>
              </div>

              <div className="overflow-x-auto border border-white/10 bg-[#080808]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-[11px] font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
                      <th className="py-4 px-5">Dimension</th>
                      <th className="py-4 px-5">Rule-Based Automation</th>
                      <th className="py-4 px-5 text-[#00FEA8]">Agentic Operations</th>
                    </tr>
                  </thead>
                  <tbody>
                    {track.comparisonRows.map((row) => (
                      <tr key={row.aspect} className="border-b border-white/[0.07] last:border-b-0 text-sm">
                        <td className="py-4 px-5 font-semibold text-white">{row.aspect}</td>
                        <td className="py-4 px-5 text-white/65">{row.ruleBased}</td>
                        <td className="py-4 px-5 text-[#00FEA8]">{row.agentic}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="bg-[#080808] hp-section border-b border-white/10">
            <div className="hp-container">
              <div className="max-w-[760px] mb-10 space-y-3">
                <span className="hp-eyebrow">WHY YOU CAN PUT IT ON A REAL PROCESS</span>
                <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
                  Built-in operational controls.
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {track.pillars.map((p) => (
                  <div key={p.number} className="bg-[#14141A] border border-white/10 p-7 space-y-3">
                    <span className="font-mono text-sm font-bold text-[#00FEA8]">{p.number}</span>
                    <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                    <p className="text-sm leading-[1.6] text-white/75">{p.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* 3. Cross-Navigation Across All 3 Greenlight Solutions */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl font-semibold text-white">Explore the Greenlight family</h2>
            <Link
              to="/solutions-catalog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#00FEA8] hover:underline"
            >
              <span>Browse Packaged Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {GREENLIGHT_TRACKS.map((item) => (
              <Link
                key={item.slug}
                to={item.link}
                className={`p-6 border transition-colors ${
                  item.slug === track.slug
                    ? "bg-[#14141A] border-[#00FEA8]"
                    : "bg-[#080808] border-white/10 hover:border-[#BE7BFF]"
                }`}
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#BE7BFF] block mb-2">
                  {item.eyebrow}
                </span>
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <span>{item.title}</span>
                  {item.slug === track.slug && <CheckCircle2 className="w-4 h-4 text-[#00FEA8]" />}
                </h3>
                <p className="text-xs text-white/65 mt-2">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Light FAQ */}
      <section className="bg-[#F6F1E4] text-[#06211A] hp-section">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
          <div className="flex flex-col gap-4">
            <span className="hp-eyebrow hp-eyebrow--light">QUESTIONS, ANSWERED</span>
            <h2 className="text-[32px] font-semibold leading-[1.2] text-[#06211A]">
              Common questions on {track.title}.
            </h2>
            <button
              type="button"
              onClick={() => navigate("/insights/agentic-ai-readiness-scorecard")}
              className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#8800CC] hover:underline w-fit"
            >
              <span>Take readiness scorecard</span>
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

      {/* 5. CTA */}
      <CloseCtaSection
        eyebrow="START WITH THIS SOLUTION"
        heading={`Pilot ${track.title} on a real use case.`}
        description="Scope a practical first milestone with clear acceptance criteria and verification gates."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "Explore All Solutions", to: "/solutions-catalog" }}
      />
    </PageShell>
  );
};

export default GreenlightTrackPage;
