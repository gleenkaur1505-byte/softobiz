import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";

const FaqSection = ({ sectionHeader, faqs = [] }) => {
  const [openIndex, setOpenIndex] = useState(0);
  const navigate = useNavigate();

  const activeFaqs = faqs.filter((f) => f.isActive !== false);

  return (
    <section id="faq" className="bg-[#F6F1E4] text-[#06211A] hp-section">
      <div className="hp-container">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16 items-start">
          {/* Left Header */}
          <ScrollReveal>
            <div className="flex flex-col gap-4">
              <div>
                <span className="hp-eyebrow hp-eyebrow--light">
                  {sectionHeader?.eyebrow || "QUESTIONS, ANSWERED"}
                </span>
              </div>
              <h2 className="text-[32px] md:text-[40px] lg:text-[44px] font-semibold leading-[1.2] text-[#06211A]">
                {sectionHeader?.heading || "What enterprise leaders ask us first."}
              </h2>
              <p className="text-[16px] leading-[1.55] text-[#333333]">
                {sectionHeader?.description || "Straight answers, before the first call."}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate(sectionHeader?.linkUrl || "/contact-us")}
                  className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#8800CC] hover:underline"
                >
                  <span>{sectionHeader?.linkText || "Ask something else"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Collapsible Accordion */}
          <div className="border-t border-x border-[#06211A]/15">
            {activeFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={faq._id || idx}
                  className="border-b border-[#06211A]/15 hover:bg-[#06211A]/[0.04] transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-6 px-5 sm:px-7 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[17px] sm:text-[18px] font-semibold text-[#06211A]">
                      {faq.question}
                    </span>
                    <Plus
                      className={`w-5 h-5 shrink-0 text-[#8800CC] transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-7 pb-6 text-[15px] leading-[1.6] text-[#333333]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
