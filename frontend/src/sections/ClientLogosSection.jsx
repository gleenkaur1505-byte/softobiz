import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { getAssetUrl } from "../services/api";

const ClientLogosSection = ({ eyebrow, logos = [] }) => {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const scrollerRef = useRef(null);

  const activeLogos = logos.filter((l) => l.isActive !== false);
  const repeatedLogos =
    activeLogos.length > 0 ? [...activeLogos, ...activeLogos, ...activeLogos] : [];

  // Smoothly advance the logo strip when not paused or hovered
  useEffect(() => {
    if (paused || hovered || activeLogos.length === 0) return;

    const timer = setInterval(() => {
      const el = scrollerRef.current;
      if (!el) return;
      el.scrollLeft += 1;
      // Seamlessly reset back when reaching one-third of duplicated track
      if (el.scrollLeft >= el.scrollWidth / 3) {
        el.scrollLeft = 0;
      }
    }, 24);

    return () => clearInterval(timer);
  }, [paused, hovered, activeLogos.length]);

  const nudge = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * 260,
      behavior: "smooth"
    });
  };

  return (
    <section className="bg-[#080808] border-b border-white/10 py-6">
      <div className="hp-container flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
        <div className="shrink-0">
          <span className="hp-eyebrow">{eyebrow || "TRUSTED BY"}</span>
        </div>

        <div className="flex-1 flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Previous logos"
            className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 text-white/70 hover:text-white hover:border-[#BE7BFF] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={scrollerRef}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="flex-1 overflow-x-hidden flex items-center gap-10 lg:gap-12 py-1 px-4"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 28px, black calc(100% - 28px), transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 28px, black calc(100% - 28px), transparent)"
            }}
            aria-label="Client logos"
          >
            {repeatedLogos.map((logo, idx) => (
              <div
                key={`${logo._id || logo.name}-${idx}`}
                className="shrink-0 flex items-center justify-center px-2"
              >
                {logo.logoUrl ? (
                  <img
                    src={getAssetUrl(logo.logoUrl)}
                    alt={logo.name}
                    className="h-7 w-auto object-contain grayscale brightness-150 opacity-75 hover:opacity-100 transition-opacity"
                  />
                ) : (
                  <span className="text-[15px] font-bold tracking-wide text-white/65 hover:text-white transition-colors whitespace-nowrap">
                    {logo.name}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Previous logos"
              className="sm:hidden h-8 w-8 flex items-center justify-center border border-white/15 text-white/70 hover:text-white hover:border-[#BE7BFF] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Next logos"
              className="h-8 w-8 flex items-center justify-center border border-white/15 text-white/70 hover:text-white hover:border-[#BE7BFF] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play logo carousel" : "Pause logo carousel"}
              className="h-8 w-8 flex items-center justify-center border border-white/15 text-white/70 hover:text-white hover:border-[#BE7BFF] transition-colors"
            >
              {paused ? (
                <Play className="w-3.5 h-3.5" />
              ) : (
                <Pause className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogosSection;
