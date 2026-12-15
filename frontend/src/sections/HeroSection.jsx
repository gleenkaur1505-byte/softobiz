import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getAssetUrl } from "../services/api";
import { navigateToLink } from "../utils/navigation";

const HeroSection = ({ hero }) => {
  const navigate = useNavigate();

  const handleAction = (link) => {
    navigateToLink(link, navigate);
  };

  return (
    <section className="relative overflow-hidden bg-[#080808] border-b border-white/10">
      {/* Subtle purple ambient glow matching Softobiz hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[720px]"
        style={{
          background:
            "radial-gradient(circle at 75% 30%, rgba(170, 0, 255, 0.16) 0%, rgba(170, 0, 255, 0.05) 40%, rgba(0, 0, 0, 0) 70%)"
        }}
      />

      <div className="hp-container relative z-10 py-16 md:py-20 lg:py-24">
        <div
          className={
            hero?.heroImage
              ? "grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center"
              : "max-w-[1000px]"
          }
        >
          <div className="flex flex-col gap-6">
            <div>
              <span className="hp-eyebrow">
                {hero?.eyebrow || "AI-LED. HUMAN-VERIFIED."}
              </span>
            </div>

            <h1 className="text-[38px] sm:text-[50px] lg:text-[64px] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              {hero?.headingWhite || "Build software faster with AI."}
              <span className="block text-[#00FEA8]">
                {hero?.headingAccent || "Deploy with confidence."}
              </span>
            </h1>

            <p className="max-w-[600px] text-[17px] sm:text-[18px] leading-[1.55] text-white/[0.78]">
              {hero?.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-1">
              <button
                type="button"
                onClick={() => handleAction(hero?.primaryButtonLink || "#why-ai-first")}
                className="hp-btn hp-btn--primary w-full sm:w-auto"
              >
                <span>{hero?.primaryButtonText || "Explore Greenlight"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => handleAction(hero?.secondaryButtonLink || "/contact-us")}
                className="hp-btn hp-btn--secondary w-full sm:w-auto"
              >
                <span>{hero?.secondaryButtonText || "Talk to our engineers"}</span>
                <ArrowRight className="w-4 h-4 text-[#BE7BFF]" />
              </button>
            </div>
          </div>

          {hero?.heroImage && (
            <div className="border border-white/10 bg-[#0F0F0F] p-2">
              <img
                src={getAssetUrl(hero.heroImage)}
                alt="Softobiz Hero"
                className="w-full h-auto max-h-[420px] object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
