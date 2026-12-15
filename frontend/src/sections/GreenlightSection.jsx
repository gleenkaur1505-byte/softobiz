import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import { getAssetUrl } from "../services/api";
import { navigateToLink } from "../utils/navigation";

const GreenlightSection = ({ greenlight }) => {
  const navigate = useNavigate();

  const handleLink = (link) => {
    navigateToLink(link, navigate);
  };

  const cards = greenlight?.cards || [];
  const scorecard = greenlight?.scorecard;

  return (
    <section
      id="why-ai-first"
      className="relative overflow-hidden bg-[#080808] hp-dotted-bg hp-section border-b border-white/10"
    >
      {/* Background visual with dark overlay */}
      {greenlight?.backgroundImage && (
        <div className="pointer-events-none absolute inset-0">
          <img
            src={getAssetUrl(greenlight.backgroundImage)}
            alt=""
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
      )}

      <div className="hp-container relative z-10">
        <ScrollReveal>
          <div className="max-w-[860px] mb-10 flex flex-col gap-4">
            <div>
              <span className="hp-eyebrow">
                {greenlight?.eyebrow || "GREENLIGHT"}
              </span>
            </div>
            <h2 className="text-[32px] md:text-[42px] lg:text-[48px] font-semibold leading-[1.2] text-white">
              {(() => {
                const full = greenlight?.heading || "AI velocity. Human greenlight.";
                if (greenlight?.headingAccent) {
                  return (
                    <>
                      {full}{" "}
                      <span className="text-[#00FEA8]">
                        {greenlight.headingAccent}
                      </span>
                    </>
                  );
                }
                if (full.includes("Human greenlight.")) {
                  const prefix = full.replace("Human greenlight.", "").trim();
                  return (
                    <>
                      {prefix}{" "}
                      <span className="text-[#00FEA8]">Human greenlight.</span>
                    </>
                  );
                }
                return full;
              })()}
            </h2>
            <p className="text-[16px] lg:text-[18px] leading-[1.55] text-white/[0.78]">
              {greenlight?.description}
            </p>
          </div>
        </ScrollReveal>

        {/* 3-Column Greenlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.08}>
              <article className="h-full bg-[#14141A] border border-white/10 hover:border-[#BE7BFF] transition-colors flex flex-col justify-between group">
                <div className="p-8 flex flex-col gap-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00FEA8]">
                    {card.eyebrow}
                  </span>
                  <h3 className="text-[24px] font-semibold leading-[1.2] text-white">
                    {card.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-white/75">
                    {card.description}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleLink(card.link)}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#BE7BFF] hover:text-[#00FEA8] transition-colors"
                    >
                      <span>{card.buttonText || "Learn more"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {card.image && (
                  <div className="aspect-[16/9] xl:aspect-[578/420] w-full overflow-hidden border-t border-white/10">
                    <img
                      src={getAssetUrl(card.image)}
                      alt={card.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Readiness Scorecard Strip */}
        {scorecard && (
          <ScrollReveal delay={0.15}>
            <div className="mt-12 bg-[#14141A] border border-white/10 border-l-2 border-l-[#AA00FF] p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
                  {scorecard.kicker}
                </span>
                <h3 className="text-[24px] font-semibold text-white">
                  {scorecard.title}
                </h3>
              </div>

              <div className="flex flex-col gap-3">
                <p className="text-[15px] leading-[1.55] text-white/[0.78]">
                  {scorecard.description}
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => handleLink(scorecard.linkUrl)}
                    className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#00FEA8] hover:underline"
                  >
                    <span>{scorecard.linkText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};

export default GreenlightSection;
