import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";

const LIFECYCLE_STAGES = [
  { number: "01", title: "Constitution", detail: "Domain invariants, security boundaries, and coding rules codified in the repository." },
  { number: "02", title: "Specification", detail: "Acceptance criteria and edge cases approved before implementation begins." },
  { number: "03", title: "Impact Map", detail: "Trace affected APIs, schemas, and downstream services prior to code edits." },
  { number: "04", title: "Proposed Diff", detail: "AI-assisted implementation paired with structured unit and integration tests." },
  { number: "05", title: "Independent Twin", detail: "Automated verifier validates coverage, SAST security, and contract parity." },
  { number: "06", title: "Human Greenlight", detail: "Senior lead inspects evidence pack and signs off merge to main." },
  { number: "07", title: "Verified Release", detail: "Automated canary checks and rollback safety in CI/CD." },
  { number: "08", title: "Live Telemetry", detail: "Continuous observability, FinOps tracking, and regression guards in production." }
];

const DELIVER_FAQS = [
  {
    question: "How is AI-DLC different from letting developers use AI autocomplete?",
    answer:
      "Autocomplete speeds up typing lines of code; AI-DLC structures specifications, impact maps, automated verification, and human approval gates across the full software lifecycle."
  },
  {
    question: "Who signs off the Three Signatures?",
    answer:
      "Your designated product and engineering leads formally approve the specification, technical blueprint, and production release."
  },
  {
    question: "Can this work inside our existing GitHub or Azure DevOps setup?",
    answer:
      "Yes. All gates run directly inside your repositories and CI/CD workflows with zero external code hosting required."
  }
];

const HowWeDeliverPage = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/all-services" },
          { label: "How We Deliver" }
        ]}
        eyebrow="HOW WE DELIVER · AI-DLC IN PRACTICE"
        title="Disciplined velocity"
        titleAccent="from specification to release."
        description="Our AI Development Lifecycle (AI-DLC) pairs AI-led execution with independent verification and three formal human signature gates—delivering speed without sacrificing quality or security."
        primaryCta={{ label: "Explore Applied Engineering", to: "/greenlight-engineer" }}
        secondaryCta={{ label: "Talk to our engineers", to: "/contact-us" }}
      />

      {/* 2. The Three Signatures */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 space-y-3">
            <span className="hp-eyebrow">THE THREE SIGNATURES</span>
            <h2 className="text-[32px] md:text-[40px] font-semibold text-white">
              Clear human authority at every high-leverage gate.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                gate: "GATE 01 · SPECIFICATION",
                title: "Intent Approval",
                detail: "Business and product owners confirm exact scope, edge cases, and acceptance criteria.",
                status: "PASS / HOLD"
              },
              {
                gate: "GATE 02 · BLUEPRINT",
                title: "Architecture & Impact",
                detail: "Principal engineers verify system impact, data privacy, and security boundaries.",
                status: "PASS / HOLD"
              },
              {
                gate: "GATE 03 · RELEASE",
                title: "Production Sign-Off",
                detail: "Release owner reviews test evidence, SAST scans, and rollback readiness before deploy.",
                status: "PASS / HOLD"
              }
            ].map((g) => (
              <div key={g.gate} className="bg-[#080808] border border-white/10 p-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-[#BE7BFF]">
                    {g.gate}
                  </span>
                  <span className="font-mono text-[10px] font-bold bg-[#00FEA8]/10 border border-[#00FEA8]/40 text-[#00FEA8] px-2 py-0.5">
                    {g.status}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white">{g.title}</h3>
                <p className="text-sm leading-[1.6] text-white/75">{g.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 8-Stage Lifecycle */}
      <section id="lifecycle" className="bg-[#080808] hp-dotted-bg hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 space-y-3">
            <span className="hp-eyebrow">THE AI DEVELOPMENT LIFECYCLE</span>
            <h2 className="text-[32px] md:text-[40px] font-semibold text-white">
              Eight connected stages from constitution to telemetry.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {LIFECYCLE_STAGES.map((st) => (
              <div key={st.number} className="bg-[#14141A] border border-white/10 p-6 space-y-2.5">
                <span className="font-mono text-sm font-bold text-[#00FEA8]">{st.number}</span>
                <h3 className="text-lg font-semibold text-white">{st.title}</h3>
                <p className="text-xs leading-[1.6] text-white/75">{st.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Greenlight Loop */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "THE AGENT", desc: "Drafts plans, code, tests, and documentation inside repository rules." },
            { label: "THE GATES", desc: "Independent verification runs tests, security checks, and parity validations." },
            { label: "THE HUMAN", desc: "Reviews compact evidence packs and retains full release authority." }
          ].map((item) => (
            <div key={item.label} className="bg-[#080808] border border-white/10 border-t-2 border-t-[#AA00FF] p-7 space-y-2">
              <p className="font-mono text-xs font-bold text-[#00FEA8]">{item.label}</p>
              <p className="text-[15.5px] leading-[1.6] text-white/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Light FAQ */}
      <section className="bg-[#F6F1E4] text-[#06211A] hp-section">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
          <div className="flex flex-col gap-4">
            <span className="hp-eyebrow hp-eyebrow--light">QUESTIONS, ANSWERED</span>
            <h2 className="text-[32px] font-semibold leading-[1.2] text-[#06211A]">
              Common delivery questions.
            </h2>
            <Link
              to="/all-services"
              className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#8800CC] hover:underline w-fit"
            >
              <span>Explore all services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="border-t border-x border-[#06211A]/15">
            {DELIVER_FAQS.map((faq, idx) => {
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

      {/* 6. CTA */}
      <CloseCtaSection
        eyebrow="DELIVERY IN PRACTICE"
        heading="See how Greenlight fits your engineering workflow."
        description="Book a technical walkthrough with our delivery architects."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "Explore Greenlight", to: "/ai-greenlight" }}
      />
    </PageShell>
  );
};

export default HowWeDeliverPage;
