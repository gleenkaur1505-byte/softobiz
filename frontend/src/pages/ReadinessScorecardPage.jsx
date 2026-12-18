import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import {
  SCORECARD_DIMENSIONS,
  SCORECARD_QUESTIONS
} from "../data/storiesInsightsData";

const ReadinessScorecardPage = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const totalQuestions = SCORECARD_QUESTIONS.length;
  const currentQ = SCORECARD_QUESTIONS[step];

  const selectOption = (score) => {
    const updated = { ...answers, [step]: score };
    setAnswers(updated);
    if (step + 1 < totalQuestions) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  const goBack = () => {
    if (finished) {
      setFinished(false);
      return;
    }
    if (step > 0) setStep(step - 1);
  };

  const resetAll = () => {
    setAnswers({});
    setStep(0);
    setFinished(false);
  };

  // Support keyboard shortcuts 1 / 2 / 3 and Backspace just like softobiz.com
  useEffect(() => {
    const onKey = (e) => {
      if (finished) return;
      if (["1", "2", "3"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const opt = currentQ?.options?.[idx];
        if (opt) selectOption(opt.score);
      } else if (e.key === "Backspace" && step > 0) {
        e.preventDefault();
        setStep((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Compute totals and check Verification Override Rule
  const dimensionScores = SCORECARD_DIMENSIONS.map((dim) => {
    const qs = SCORECARD_QUESTIONS
      .map((q, idx) => ({ ...q, idx }))
      .filter((q) => q.dimension === dim.id);
    const total = qs.reduce((sum, q) => sum + (answers[q.idx] ?? 0), 0);
    return { ...dim, score: total, max: qs.length * 2 };
  });

  const totalScore = dimensionScores.reduce((sum, d) => sum + d.score, 0);
  const verificationScore =
    dimensionScores.find((d) => d.id === "verification")?.score ?? 0;

  let bandLabel = "Production Ready";
  let bandDescription =
    "Strong foundations across strategy, permissioned data, verification gates, and engineering continuity.";

  if (verificationScore === 0) {
    bandLabel = "Verification Hold (Override Triggered)";
    bandDescription =
      "Even if strategy or data scores well, scoring 0 in Verification & Guardrails blocks safe autonomous scale. Establish independent checks and human sign-off gates before expanding AI in production.";
  } else if (totalScore <= 7) {
    bandLabel = "Early Foundation";
    bandDescription =
      "AI activity is currently experimental. Start with a 2-week AI Readiness Assessment to align data boundaries and priority use cases.";
  } else if (totalScore <= 14) {
    bandLabel = "Building Momentum";
    bandDescription =
      "Core capabilities are emerging, but integration and verification gaps remain. A 30-day governed prototype or Greenlight pilot will accelerate safe delivery.";
  }

  return (
    <PageShell>
      {/* Header Band */}
      <section className="bg-[#080808] border-b border-white/10 py-12">
        <div className="hp-container space-y-4">
          <nav className="flex items-center gap-2 text-[12.5px] text-white/55">
            <Link to="/" className="hover:text-[#00FEA8]">Home</Link>
            <span className="text-white/30">/</span>
            <Link to="/insights" className="hover:text-[#00FEA8]">Insights</Link>
            <span className="text-white/30">/</span>
            <span className="text-white/85">Agentic AI Readiness Scorecard</span>
          </nav>

          <span className="hp-eyebrow">SCORED DIAGNOSTIC · 3 MINUTES</span>
          <h1 className="text-[34px] md:text-[46px] font-semibold leading-[1.12] text-white">
            Find your <span className="text-[#00FEA8]">AI readiness gaps.</span>
          </h1>
          <p className="text-[16px] text-white/75 max-w-[680px]">
            Ten questions across five dimensions to pinpoint where your AI delivery, data, or governance setup needs strengthening. No form or email required.
          </p>
        </div>
      </section>

      {/* Wizard + Sticky Dimension Sidebar */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-10 items-start">
          {/* Left Interactive Area */}
          {!finished ? (
            <div className="bg-[#14141A] border border-white/10 p-7 sm:p-9 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs font-bold text-[#00FEA8]">
                  {currentQ.dimensionLabel}
                </span>
                <span className="font-mono text-xs text-white/60">
                  {step + 1} / {totalQuestions}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="h-1.5 w-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#00FEA8] transition-all duration-300"
                  style={{ width: `${((step + 1) / totalQuestions) * 100}%` }}
                />
              </div>

              <h2 className="text-[22px] sm:text-[26px] font-semibold leading-[1.3] text-white">
                {currentQ.question}
              </h2>

              <div className="space-y-3 pt-2">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = answers[step] === opt.score;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => selectOption(opt.score)}
                      className={`w-full text-left p-4 border transition-colors flex items-start gap-3 ${
                        isSelected
                          ? "bg-[#AA00FF]/20 border-[#AA00FF] text-white"
                          : "bg-[#080808] border-white/15 text-white/85 hover:border-[#00FEA8]"
                      }`}
                    >
                      <span className="font-mono text-xs font-bold text-[#BE7BFF] border border-white/15 px-2 py-0.5 shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-[15px] leading-[1.5]">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs text-white/55">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={step === 0}
                  className="inline-flex items-center gap-1.5 hover:text-white disabled:opacity-30"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous (Backspace)</span>
                </button>
                <span>Press keys 1, 2, or 3 to answer</span>
              </div>
            </div>
          ) : (
            <div className="bg-[#14141A] border border-white/10 border-l-2 border-l-[#00FEA8] p-7 sm:p-9 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-bold text-[#00FEA8]">
                    YOUR READINESS SCORE
                  </span>
                  <h2 className="text-[28px] sm:text-[34px] font-semibold text-white mt-1">
                    {totalScore} / 20 — {bandLabel}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-2 text-xs text-white hover:border-[#BE7BFF]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake</span>
                </button>
              </div>

              <p className="text-[15.5px] leading-[1.65] text-white/80">
                {bandDescription}
              </p>

              <div className="space-y-3 pt-2">
                {dimensionScores.map((dim) => (
                  <div key={dim.id} className="bg-[#080808] border border-white/10 p-4 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-white">{dim.name}</span>
                      <span
                        className={`font-mono ${
                          dim.score === 0 ? "text-red-400" : "text-[#00FEA8]"
                        }`}
                      >
                        {dim.score} / {dim.max}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10">
                      <div
                        className={`h-full ${
                          dim.score === 0 ? "bg-red-500" : "bg-[#00FEA8]"
                        }`}
                        style={{ width: `${(dim.score / dim.max) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link to="/ai-readiness-assessment" className="hp-btn hp-btn--primary">
                  <span>Book 2-Week AI Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/ai-greenlight" className="hp-btn hp-btn--secondary">
                  <span>Explore Greenlight</span>
                </Link>
              </div>
            </div>
          )}

          {/* Right Sticky Sidebar */}
          <aside className="bg-[#14141A] border border-white/10 p-6 space-y-4 lg:sticky lg:top-24">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
              WHAT IS BEING SCORED
            </p>
            <div className="space-y-3">
              {SCORECARD_DIMENSIONS.map((d) => {
                const isActive = !finished && currentQ?.dimension === d.id;
                return (
                  <div
                    key={d.id}
                    className={`p-3 border transition-colors ${
                      isActive
                        ? "bg-[#080808] border-[#00FEA8]"
                        : "bg-[#080808]/60 border-white/10"
                    }`}
                  >
                    <p className="text-xs font-semibold text-white">{d.name}</p>
                    <p className="text-[11.5px] text-white/60 mt-0.5">{d.desc}</p>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </section>

      {/* Bottom Scoring Methodology */}
      <section className="bg-[#101014] py-14">
        <div className="hp-container max-w-[820px] space-y-3">
          <span className="hp-eyebrow">METHODOLOGY</span>
          <h2 className="text-2xl font-semibold text-white">
            How this is scored, and the one rule that overrides the total.
          </h2>
          <p className="text-[15px] leading-[1.65] text-white/75">
            Each question scores 0, 1, or 2 points (maximum 20 across five dimensions). However, if your score in <strong>04 Verification &amp; Guardrails</strong> is 0, your readiness band automatically locks to <em>Verification Hold</em>—because shipping unchecked AI into production amplifies risk regardless of strategy or data maturity.
          </p>
        </div>
      </section>
    </PageShell>
  );
};

export default ReadinessScorecardPage;
