import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import { navigateToLink } from "../utils/navigation";

const WhySoftobizSection = ({ whySoftobiz }) => {
  const navigate = useNavigate();
  const blocks = whySoftobiz?.blocks || [];

  const handleLink = (link) => {
    navigateToLink(link, navigate);
  };

  return (
    <section
      id="why-softobiz"
      className="bg-[#080808] hp-section border-b border-white/10"
    >
      <div className="hp-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-24 items-start">
          {/* Left Sticky/Summary Column */}
          <ScrollReveal>
            <div className="flex flex-col gap-4 lg:sticky lg:top-12">
              <div>
                <span className="hp-eyebrow">
                  {whySoftobiz?.eyebrow || "WHY SOFTOBIZ"}
                </span>
              </div>
              <h2 className="text-[32px] md:text-[42px] lg:text-[48px] font-semibold leading-[1.2] text-white">
                {whySoftobiz?.heading || "Engineers close to your business."}
              </h2>
              <p className="text-[16px] lg:text-[18px] leading-[1.55] text-white/[0.78]">
                {whySoftobiz?.description}
              </p>
            </div>
          </ScrollReveal>

          {/* Right Numbered Content Blocks */}
          <div className="flex flex-col">
            {blocks.map((block, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.08}>
                <div className="border-t border-white/10 hover:border-[#AA00FF] transition-colors py-8 grid grid-cols-[48px_1fr] gap-4 items-start">
                  <span className="font-mono text-[16px] font-bold text-[#00FEA8] pt-1">
                    {block.number || `0${idx + 1}`}
                  </span>

                  <div className="flex flex-col gap-3">
                    <h3 className="text-[24px] font-semibold leading-[1.25] text-white">
                      {block.title}
                    </h3>
                    <p className="text-[16px] leading-[1.55] text-white/[0.78]">
                      {block.description}
                    </p>
                    {block.linkText && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => handleLink(block.linkUrl)}
                          className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#BE7BFF] hover:text-[#00FEA8] transition-colors"
                        >
                          <span>{block.linkText}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySoftobizSection;
