import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import { getAssetUrl } from "../services/api";
import { navigateToLink } from "../utils/navigation";

const IndustriesSection = ({ sectionHeader, industries = [] }) => {
  const navigate = useNavigate();
  const activeIndustries = industries.filter((i) => i.isActive !== false);

  const handleLink = (link) => {
    navigateToLink(link, navigate);
  };

  return (
    <section
      id="industries"
      className="bg-[#080808] hp-dotted-bg hp-section border-b border-white/10"
    >
      <div className="hp-container">
        <ScrollReveal>
          <div className="max-w-[760px] mb-10 flex flex-col gap-4">
            <div>
              <span className="hp-eyebrow">
                {sectionHeader?.eyebrow || "INDUSTRIES WE SERVE"}
              </span>
            </div>
            <h2 className="text-[32px] md:text-[42px] lg:text-[48px] font-semibold leading-[1.2] text-white">
              {sectionHeader?.heading || "Built around your operating reality."}
            </h2>
            <p className="text-[16px] lg:text-[18px] leading-[1.55] text-white/[0.78]">
              {sectionHeader?.description}
            </p>
          </div>
        </ScrollReveal>

        {/* Expanding 5-panel horizontal strip on xl desktop, stacked cards on mobile/tablet */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xl:flex xl:flex-row xl:h-[540px] xl:gap-2">
          {activeIndustries.map((ind, idx) => (
            <article
              key={ind._id || idx}
              className="group relative min-h-[380px] xl:min-h-0 xl:h-full xl:flex-1 xl:hover:flex-[2.2] transition-all duration-500 ease-out overflow-hidden border border-white/10 hover:border-[#00FEA8]/60 flex flex-col justify-between bg-[#080808]"
            >
              {ind.image && (
                <img
                  src={getAssetUrl(ind.image)}
                  alt={ind.title}
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}

              {/* Top-left number badge */}
              <div className="relative z-10 p-4">
                <span className="inline-block bg-[#080808]/90 border border-white/15 px-2.5 py-1 font-mono text-[12px] font-bold text-[#00FEA8]">
                  {ind.numberLabel || `0${idx + 1}`}
                </span>
              </div>

              {/* Bottom dark gradient scrim */}
              <div className="relative z-10 bg-gradient-to-t from-black via-black/90 to-black/20 pt-20 p-5 flex flex-col gap-2.5">
                <h3 className="text-[21px] font-semibold leading-[1.25] text-white">
                  {ind.title}
                </h3>
                <p className="text-[13.5px] leading-[1.5] text-white/75">
                  {ind.shortDescription || ind.description}
                </p>
                <button
                  type="button"
                  onClick={() => handleLink(ind.link || "/contact-us")}
                  className="mt-1 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#00FEA8] hover:underline w-fit"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Hub Link */}
        <div className="mt-10 pt-8 border-t border-white/10 max-w-[78ch] flex flex-col gap-2.5">
          <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
            {sectionHeader?.hubKicker || "More industries"}
          </span>
          <p className="text-[15px] text-white/75">
            {sectionHeader?.hubText}
          </p>
          <div>
            <button
              type="button"
              onClick={() =>
                handleLink(sectionHeader?.hubLinkUrl || "/contact-us")
              }
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-white hover:text-[#00FEA8] transition-colors"
            >
              <span>{sectionHeader?.hubLinkText || "All industries"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
