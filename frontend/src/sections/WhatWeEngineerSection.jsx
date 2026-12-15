import {
  ArrowRight,
  BarChart3,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe2,
  Layers,
  Shield,
  Sparkles,
  Workflow
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import { getAssetUrl } from "../services/api";
import { navigateToLink } from "../utils/navigation";

const SERVICE_ICONS = {
  Cpu,
  BarChart3,
  Cloud,
  Globe2,
  Shield,
  Sparkles,
  Database,
  Code2,
  Layers,
  Workflow
};

const WhatWeEngineerSection = ({ sectionHeader, services = [] }) => {
  const navigate = useNavigate();
  const activeServices = services.filter((s) => s.isActive !== false);

  const handleLink = (link) => {
    navigateToLink(link, navigate);
  };

  return (
    <section
      id="services"
      className="bg-[#14141A] hp-dotted-bg hp-section border-b border-white/10"
    >
      <div className="hp-container">
        <ScrollReveal>
          <div className="max-w-[920px] mb-12 flex flex-col gap-4">
            <div>
              <span className="hp-eyebrow">
                {sectionHeader?.eyebrow || "WHAT WE ENGINEER"}
              </span>
            </div>
            <h2 className="text-[30px] md:text-[38px] lg:text-[44px] font-semibold leading-[1.2] text-white">
              {sectionHeader?.heading}
            </h2>
            <p className="text-[16px] lg:text-[18px] leading-[1.55] text-white/[0.78]">
              {sectionHeader?.description}
            </p>
          </div>
        </ScrollReveal>

        {/* 4-Column Staggered Grid matching Softobiz */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-start">
          {activeServices.map((service, idx) => {
            // Stagger 2nd and 4th cards downward on xl desktop
            const staggerClass =
              idx === 1 ? "xl:mt-8" : idx === 3 ? "xl:mt-12" : "";
            const IconComp = SERVICE_ICONS[service.icon] || null;

            return (
              <ScrollReveal key={service._id || idx} delay={idx * 0.08}>
                <article
                  className={`srv-card group bg-[#080808] border border-white/10 flex flex-col ${staggerClass}`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#14141A]">
                    {service.image && (
                      <img
                        src={getAssetUrl(service.image)}
                        alt={service.title}
                        className="h-full w-full object-cover filter grayscale-[65%] group-hover:grayscale-0 transition-all duration-300"
                      />
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[13px] font-bold text-[#BE7BFF] group-hover:text-[#00FEA8] transition-colors">
                        {service.numberLabel || `0${idx + 1}`}
                      </span>
                      {IconComp && (
                        <IconComp className="w-4 h-4 text-[#BE7BFF]/80 group-hover:text-[#00FEA8] transition-colors" />
                      )}
                    </div>

                    <h3 className="text-[22px] font-semibold leading-[1.25] text-white">
                      {service.title}
                    </h3>

                    <p className="text-[14px] leading-[1.55] text-white/75 flex-1">
                      {service.shortDescription || service.description}
                    </p>

                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() => handleLink(service.link || "/contact-us")}
                        className="inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.14em] text-white group-hover:text-[#00FEA8] transition-colors"
                      >
                        <span>EXPLORE</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatWeEngineerSection;
