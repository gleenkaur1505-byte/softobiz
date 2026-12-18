import { useLocation } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";
import { PACKAGED_OFFERS_BY_SLUG } from "../data/solutionsPagesData";

const PackagedOfferPage = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  const offer =
    PACKAGED_OFFERS_BY_SLUG[slug] || PACKAGED_OFFERS_BY_SLUG["ai-readiness-assessment"];

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Solutions", to: "/solutions-catalog" },
          { label: offer.title.replace(/\.$/, "") }
        ]}
        eyebrow={offer.eyebrow}
        title={offer.title}
        titleAccent={offer.titleAccent}
        description={offer.description}
        primaryCta={{ label: "Book this packaged offer", to: "/contact-us" }}
        secondaryCta={{ label: "All packaged offers", to: "/solutions-catalog" }}
      />

      {/* 2. What You Get */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 space-y-3">
            <span className="hp-eyebrow">WHAT YOU GET</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
              Concrete deliverables built for executive and engineering sign-off.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offer.deliverables.map((d) => (
              <div key={d.number} className="bg-[#080808] border border-white/10 p-6 space-y-2.5">
                <span className="font-mono text-sm font-bold text-[#00FEA8]">{d.number}</span>
                <h3 className="text-xl font-semibold text-white">{d.title}</h3>
                <p className="text-sm leading-[1.6] text-white/75">{d.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Quote Divider + Who It Is For */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <blockquote className="text-[24px] md:text-[30px] font-semibold leading-[1.3] text-white border-l-2 border-[#AA00FF] pl-6">
            “{offer.quote}”
          </blockquote>

          <div className="space-y-3">
            <span className="hp-eyebrow">WHO IT IS FOR</span>
            <p className="text-[16px] leading-[1.65] text-white/80">{offer.whoFor}</p>
          </div>
        </div>
      </section>

      {/* 4. Execution Timeline */}
      <section id="plan" className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 space-y-3">
            <span className="hp-eyebrow">{offer.planTitle}</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
              Structured week-by-week execution.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {offer.planSteps.map((step) => (
              <div
                key={step.window}
                className="bg-[#080808] border border-white/10 border-t-2 border-t-[#00FEA8] p-6 space-y-2.5"
              >
                <span className="font-mono text-xs font-bold text-[#BE7BFF]">
                  {step.window}
                </span>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="text-sm leading-[1.55] text-white/75">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Expected Outcomes Table */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-8 space-y-3">
            <span className="hp-eyebrow">EXPECTED OUTCOMES</span>
            <h2 className="text-[28px] md:text-[36px] font-semibold text-white">
              What success looks like at handover.
            </h2>
          </div>

          <div className="overflow-x-auto border border-white/10 bg-[#14141A]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
                  <th className="py-4 px-5">Outcome</th>
                  <th className="py-4 px-5">What It Means</th>
                  <th className="py-4 px-5">Measure</th>
                </tr>
              </thead>
              <tbody>
                {offer.outcomes.map((row) => (
                  <tr key={row.outcome} className="border-b border-white/[0.07] last:border-b-0 text-sm">
                    <td className="py-4 px-5 font-semibold text-white">{row.outcome}</td>
                    <td className="py-4 px-5 text-white/75">{row.means}</td>
                    <td className="py-4 px-5 font-medium text-[#00FEA8]">{row.measure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <CloseCtaSection
        eyebrow="START THIS ENGAGEMENT"
        heading="Ready to lock in a kickoff date?"
        description="Share your target timeframe and systems context—our leads will confirm scope and kickoff."
        primaryCta={{ label: "Schedule Kickoff Call", to: "/contact-us" }}
        secondaryCta={{ label: "Browse All Offers", to: "/solutions-catalog" }}
        showQuickForm
      />
    </PageShell>
  );
};

export default PackagedOfferPage;
