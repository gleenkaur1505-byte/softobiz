import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { navigateToLink } from "../utils/navigation";

// Shared dark interior hero matching softobiz.com sub-pages
const PageHero = ({
  breadcrumbs = [],
  eyebrow,
  title,
  titleAccent = "",
  description,
  primaryCta,
  secondaryCta,
  bullets = [],
  rightContent = null,
  heroImage = "",
  heroImageAlt = ""
}) => {
  const navigate = useNavigate();
  const hasRightColumn = Boolean(rightContent || heroImage);

  return (
    <section className="relative overflow-hidden bg-[#080808] border-b border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[500px] w-[720px]"
        style={{
          background:
            "radial-gradient(circle at 75% 30%, rgba(170, 0, 255, 0.16) 0%, rgba(170, 0, 255, 0.05) 40%, rgba(0, 0, 0, 0) 70%)"
        }}
      />

      <div className="hp-container relative z-10 py-14 md:py-20">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-[12.5px] text-white/55"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="inline-flex items-center gap-2">
                {idx > 0 && <span className="text-white/30">/</span>}
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="hover:text-[#00FEA8] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/85">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div
          className={
            hasRightColumn
              ? "grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-14 items-center"
              : "max-w-[960px]"
          }
        >
          <div className="flex flex-col gap-5">
            {eyebrow && (
              <div>
                <span className="hp-eyebrow">{eyebrow}</span>
              </div>
            )}

            <h1 className="text-[36px] sm:text-[46px] lg:text-[56px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
              {title}
              {titleAccent && (
                <span className="block text-[#00FEA8]">{titleAccent}</span>
              )}
            </h1>

            {description && (
              <p className="max-w-[660px] text-[16.5px] sm:text-[18px] leading-[1.6] text-white/[0.78]">
                {description}
              </p>
            )}

            {(primaryCta || secondaryCta) && (
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                {primaryCta && (
                  <button
                    type="button"
                    onClick={() => navigateToLink(primaryCta.to, navigate)}
                    className="hp-btn hp-btn--primary w-full sm:w-auto"
                  >
                    <span>{primaryCta.label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                {secondaryCta && (
                  <button
                    type="button"
                    onClick={() => navigateToLink(secondaryCta.to, navigate)}
                    className="hp-btn hp-btn--secondary w-full sm:w-auto"
                  >
                    <span>{secondaryCta.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#BE7BFF]" />
                  </button>
                )}
              </div>
            )}
          </div>

          {rightContent ? (
            <div>{rightContent}</div>
          ) : heroImage ? (
            <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0d0d12] shadow-2xl">
              <img
                src={heroImage}
                alt={heroImageAlt || title}
                className="w-full h-auto aspect-[16/10] object-cover"
              />
            </div>
          ) : null}
        </div>

        {bullets.length > 0 && (
          <ul className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[14px] leading-[1.55] text-white/80">
                <span className="mt-1.5 h-2 w-2 shrink-0 bg-[#00FEA8]" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default PageHero;
