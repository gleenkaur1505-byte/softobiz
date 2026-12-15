import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import { navigateToLink } from "../utils/navigation";

const ContactCtaSection = ({ contactCta }) => {
  const navigate = useNavigate();

  const handleAction = (link) => {
    navigateToLink(link, navigate);
  };

  return (
    <section
      id="contact"
      className="bg-[#080808] border-t-4 border-[#AA00FF] hp-section"
    >
      <div className="hp-container">
        <ScrollReveal>
          <div className="max-w-[900px] flex flex-col gap-6 items-start">
            <h2 className="text-[36px] md:text-[48px] lg:text-[60px] font-semibold leading-[1.12] text-white">
              {contactCta?.heading || "Start with your first Greenlight use case."}
            </h2>

            <p className="max-w-[640px] text-[17px] lg:text-[18px] leading-[1.55] text-white/[0.78]">
              {contactCta?.description}
            </p>

            <button
              type="button"
              onClick={() =>
                handleAction(contactCta?.buttonLink || "/contact-us")
              }
              className="hp-btn hp-btn--primary"
            >
              <span>
                {contactCta?.buttonText || "Discuss your first Greenlight use case"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactCtaSection;
