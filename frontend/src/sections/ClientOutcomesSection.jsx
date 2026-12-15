import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import { getAssetUrl } from "../services/api";
import { navigateToLink } from "../utils/navigation";

const ClientOutcomesSection = ({ sectionHeader, caseStudies = [] }) => {
  const navigate = useNavigate();
  const visibleCases = caseStudies.filter((c) => c.isPublished !== false);

  const handleLink = (link) => {
    navigateToLink(link, navigate);
  };

  return (
    <section
      id="case-studies"
      className="bg-[#080808] hp-section border-b border-white/10"
    >
      <div className="hp-container">
        <ScrollReveal>
          <div className="max-w-[720px] mb-10 flex flex-col gap-4">
            <div>
              <span className="hp-eyebrow">
                {sectionHeader?.eyebrow || "CLIENT OUTCOMES"}
              </span>
            </div>
            <h2 className="text-[32px] md:text-[42px] lg:text-[48px] font-semibold leading-[1.2] text-white">
              {sectionHeader?.heading || "Engineering measured in business outcomes."}
            </h2>
            <p className="text-[16px] lg:text-[18px] leading-[1.55] text-white/[0.78]">
              {sectionHeader?.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleCases.map((cs, idx) => (
            <ScrollReveal key={cs._id || idx} delay={idx * 0.08}>
              <article className="h-full bg-[#14141A] border border-white/10 hover:border-[#BE7BFF] transition-colors flex flex-col">
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#14141A]">
                  {cs.image && (
                    <img
                      src={getAssetUrl(cs.image)}
                      alt={cs.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <span className="hidden md:inline-block absolute bottom-3 left-4 bg-[#080808]/90 border border-white/15 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white">
                    {cs.categoryTag || cs.industry}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-white/60 mb-3">
                    {cs.clientName}
                  </p>

                  {cs.metricValue && (
                    <div className="mb-4">
                      <p className="text-[34px] font-bold leading-none text-[#00FEA8]">
                        {cs.metricValue}
                      </p>
                      <p className="text-[13px] text-white/70 mt-1">
                        {cs.metricLabel}
                      </p>
                    </div>
                  )}

                  <h3 className="text-[22px] font-semibold leading-[1.25] text-white mb-3 min-h-[56px]">
                    {cs.title}
                  </h3>

                  <p className="text-[14px] leading-[1.55] text-white/75 flex-1">
                    {cs.shortDescription}
                  </p>

                  <div className="mt-5 pt-2">
                    <button
                      type="button"
                      onClick={() => handleLink(cs.link || "/contact-us")}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#BE7BFF] hover:text-[#00FEA8] transition-colors"
                    >
                      <span>Read the case study</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-10">
          <button
            type="button"
            onClick={() =>
              handleLink(sectionHeader?.buttonLink || "/contact-us")
            }
            className="hp-btn hp-btn--secondary"
          >
            <span>{sectionHeader?.buttonText || "View all case studies"}</span>
            <ArrowRight className="w-4 h-4 text-[#BE7BFF]" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ClientOutcomesSection;
