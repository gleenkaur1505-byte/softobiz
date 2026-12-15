import { useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import { getAssetUrl } from "../services/api";

const TestimonialsSection = ({ sectionHeader, testimonials = [] }) => {
  const activeItems = testimonials.filter((t) => t.isActive !== false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalItem, setModalItem] = useState(null);

  if (activeItems.length === 0) return null;

  const safeIndex = currentIndex % activeItems.length;
  const active = activeItems[safeIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? activeItems.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeItems.length);
  };

  return (
    <section
      id="testimonials"
      className="bg-[#14141A] hp-dotted-bg hp-section border-b border-white/10"
    >
      <div className="hp-container">
        <ScrollReveal>
          <h2 className="text-[32px] md:text-[42px] lg:text-[48px] font-semibold leading-[1.2] text-white mb-10">
            {sectionHeader?.heading || "In their words."}
          </h2>
        </ScrollReveal>

        <div className="border-y border-white/10 bg-[#080808] grid grid-cols-1 lg:grid-cols-[42%_58%] min-h-[450px]">
          {/* Left quote & controls */}
          <div className="p-8 lg:p-12 flex flex-col justify-between gap-8">
            <div className="flex gap-6">
              {/* Vertical progress rail */}
              <div className="flex flex-col gap-2.5 pt-1 shrink-0">
                {activeItems.map((item, idx) => (
                  <button
                    key={item._id || idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Show testimonial ${idx + 1}`}
                    className={`w-[3px] h-14 transition-colors ${
                      idx === safeIndex
                        ? "bg-[#00FEA8]"
                        : "bg-white/15 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <div className="flex flex-col gap-5">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-white/60">
                  {active.company || active.name}
                </p>

                <blockquote className="text-[22px] lg:text-[24px] font-medium leading-[1.35] text-white">
                  {active.message}
                </blockquote>

                <p className="text-[14px] text-white/70">
                  {active.name}
                  {active.designation ? `, ${active.designation}` : ""}
                  {active.company ? `, ${active.company}` : ""}
                </p>
              </div>
            </div>

            {/* Bottom slider controls */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="h-10 w-10 flex items-center justify-center border border-white/15 text-white hover:border-[#BE7BFF] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="h-10 w-10 flex items-center justify-center border border-white/15 text-white hover:border-[#BE7BFF] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="text-[13px] font-mono text-white/60">
                <span className="text-[#BE7BFF] font-bold">
                  {safeIndex + 1}
                </span>{" "}
                / {activeItems.length}
              </div>
            </div>
          </div>

          {/* Right portrait visual + Watch overlay */}
          <div className="relative min-h-[300px] lg:min-h-[450px] overflow-hidden border-t lg:border-t-0 lg:border-l border-white/10 bg-[#14141A]">
            {active.image && (
              <img
                src={getAssetUrl(active.image)}
                alt={active.name}
                className="h-full w-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

            <button
              type="button"
              onClick={() => setModalItem(active)}
              className="absolute bottom-6 left-6 inline-flex items-center gap-3 bg-[#080808]/95 border border-[#00FEA8]/60 px-4 py-2.5 hover:border-[#00FEA8] transition-colors group"
            >
              <span className="h-8 w-8 rounded-full bg-[#00FEA8] text-[#080808] flex items-center justify-center group-hover:scale-105 transition-transform">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#00FEA8]">
                WATCH
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Story Modal */}
      {modalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${modalItem.name} testimonial`}
          onClick={() => setModalItem(null)}
          className="fixed inset-0 z-[80] bg-black/80 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0F0F0F] border border-white/20 max-w-xl w-full p-6 relative"
          >
            <button
              type="button"
              onClick={() => setModalItem(null)}
              aria-label="Close"
              className="absolute top-4 right-4 h-9 w-9 flex items-center justify-center border border-white/15 text-white hover:border-[#BE7BFF]"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00FEA8] mb-2">
              {modalItem.company}
            </p>
            <h3 className="text-[22px] font-semibold text-white mb-4">
              {modalItem.name} — {modalItem.designation}
            </h3>

            {modalItem.videoUrl ? (
              <div className="aspect-video w-full bg-black mb-4 border border-white/10">
                <iframe
                  src={modalItem.videoUrl}
                  title={modalItem.name}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            ) : (
              <p className="text-[16px] leading-[1.6] text-white/85 mb-4">
                “{modalItem.message}”
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default TestimonialsSection;
