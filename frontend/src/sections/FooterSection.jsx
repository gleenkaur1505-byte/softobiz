import { useState } from "react";
import { ArrowRight, Facebook, Instagram, Linkedin, Twitter, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import { navigateToLink } from "../utils/navigation";

const SocialIcon = ({ platform }) => {
  const name = (platform || "").toLowerCase();
  if (name.includes("linkedin")) return <Linkedin className="w-4 h-4" />;
  if (name.includes("facebook")) return <Facebook className="w-4 h-4" />;
  if (name.includes("instagram")) return <Instagram className="w-4 h-4" />;
  return <Twitter className="w-4 h-4" />;
};





const POLICY_SUMMARIES = {
  "Privacy Policy":
    "Softobiz Technologies collects only necessary contact and enquiry information to respond to your engineering requests and improve our services. We never sell personal information to third parties.",
  "Terms of Use":
    "By accessing this platform, you agree to use Softobiz services and documentation responsibly and in compliance with applicable software licensing and intellectual property laws.",
  "Cookie Preferences":
    "We use essential session storage for authentication and minimal preferences. No intrusive third-party advertising trackers are active on this site.",
  "Refund Policy":
    "Engagement milestones, service retainers, and deliverables are governed by your signed Master Services Agreement (MSA) and Statement of Work (SOW).",
  "Modern Slavery Policy":
    "Softobiz maintains zero tolerance for forced labour or unethical employment practices across all global delivery centres and partner supply chains."
};

const FooterSection = ({ footer }) => {
  const navigate = useNavigate();
  const [activePolicy, setActivePolicy] = useState(null);

  const handleLink = (url) => {
    navigateToLink(url, navigate);
  };

  const handleLegalClick = (item) => {
    if (item.url && item.url.startsWith("/")) {
      navigateToLink(item.url, navigate);
      return;
    }
    if (!item.url || item.url === "#footer" || item.url === "#") {
      setActivePolicy({
        title: item.label,
        body:
          POLICY_SUMMARIES[item.label] ||
          `Details regarding ${item.label} are available upon request via our Contact page.`
      });
      return;
    }
    navigateToLink(item.url, navigate);
  };

  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-[#080808] text-white"
    >
      <div className="max-w-[1320px] mx-auto px-6 pb-8 pt-12 min-[1181px]:px-10 min-[1181px]:pb-10 min-[1181px]:pt-16">
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-1 gap-[34px] min-[641px]:grid-cols-2 min-[1181px]:grid-cols-[1.1fr_1fr_1fr_1fr_1fr] min-[1181px]:gap-10">
          {/* Col 1: Brand + CTA + Socials */}
          <div className="flex flex-col gap-5">
            <Link to="/" className="inline-flex items-center gap-2.5 w-fit">
              <BrandLogo logoUrl={footer?.logoUrl} logoText="Softobiz" />
            </Link>

            <p className="text-[14px] leading-[1.55] text-white/75 max-w-[260px]">
              {footer?.tagline ||
                "Engineering that works. Partnership that lasts."}
            </p>

            <div>
              <button
                type="button"
                onClick={() => handleLink(footer?.ctaLink || "/contact-us")}
                className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 text-[13.5px] font-semibold text-white hover:border-[#BE7BFF] transition-colors"
              >
                <span>{footer?.ctaText || "Talk to an Expert"}</span>
                <ArrowRight className="w-4 h-4 text-[#BE7BFF]" />
              </button>
            </div>
{/*}
            <div className="flex items-center gap-2 pt-1">
              {(footer?.socialLinks || []).map((social, idx) => (
                <a
                  key={idx}
                  href={social.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.platform}
                  className="h-11 w-11 border border-white/15 flex items-center justify-center text-white/80 hover:text-[#00FEA8] hover:border-[#00FEA8] transition-colors"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>*/}

            <div className="flex items-center gap-2 pt-1">
  {(footer?.socialLinks || []).map((social, idx) => {
    const platform = (social.platform || "").toLowerCase();

    const socialUrls = {
      linkedin: "https://www.linkedin.com/",
      facebook: "https://www.facebook.com/",
      instagram: "https://www.instagram.com/",
      twitter: "https://www.twitter.com/"
    };

    const url =
      Object.keys(socialUrls).find((key) => platform.includes(key));

    return (
      <a
        key={idx}
        href={url ? socialUrls[url] : "#"}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social.platform}
        className="h-11 w-11 border border-white/15 flex items-center justify-center text-white/80 hover:text-[#00FEA8] hover:border-[#00FEA8] transition-colors"
      >
        <SocialIcon platform={social.platform} />
      </a>
    );
  })}
</div>
          </div>

          {/* Cols 2-5: Navigation Columns */}
          {(footer?.columns || []).map((col, idx) => (
            <div key={idx}>
              <h4 className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white/50 mb-4">
                {col.heading}
              </h4>
              <ul className="space-y-1">
                {(col.links || []).map((link, lIdx) => (
                  <li key={lIdx}>
                    <button
                      type="button"
                      onClick={() => handleLink(link.url)}
                      className="text-left py-[6px] text-[13.5px] text-white hover:text-[#00FEA8] transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Offices Strip */}
        <div className="mt-[52px] border-t border-white/[0.16] pt-7">
          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white/50 mb-5">
            OFFICES
          </p>
          <div className="grid grid-cols-1 min-[461px]:grid-cols-2 min-[701px]:grid-cols-3 min-[1081px]:grid-cols-5 gap-6">
            {(footer?.offices || []).map((office, idx) => (
              <div key={idx}>
                <h5 className="text-[14px] font-bold text-white mb-1">
                  {office.city}
                </h5>
                <p className="text-[12.5px] leading-[1.55] text-white/65">
                  {office.addressLine1}
                </p>
                <p className="text-[12.5px] leading-[1.55] text-white/65">
                  {office.addressLine2}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-[52px] border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-white/60">
          <div className="flex flex-wrap items-center gap-5">
            {(footer?.legalLinks || []).map((l, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleLegalClick(l)}
                className="hover:text-[#00FEA8] transition-colors"
              >
                {l.label}
              </button>
            ))}
            <Link
              to="/admin"
              className="text-[#BE7BFF] hover:text-[#00FEA8] font-semibold transition-colors"
            >
              CMS Admin
            </Link>
          </div>

          <p>{footer?.copyrightText}</p>
        </div>
      </div>

      {/* Legal Policy Modal */}
      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePolicy.title}
          onClick={() => setActivePolicy(null)}
          className="fixed inset-0 z-[80] bg-black/80 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0F0F0F] border border-white/20 max-w-lg w-full p-6 relative"
          >
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              aria-label="Close"
              className="absolute top-4 right-4 h-9 w-9 flex items-center justify-center border border-white/15 text-white hover:border-[#BE7BFF]"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00FEA8] mb-2">
              SOFTOBIZ LEGAL
            </p>
            <h3 className="text-xl font-semibold text-white mb-3">
              {activePolicy.title}
            </h3>
            <p className="text-sm leading-relaxed text-white/80 mb-5">
              {activePolicy.body}
            </p>
            <button
              type="button"
              onClick={() => {
                setActivePolicy(null);
                navigate("/contact-us");
              }}
              className="hp-btn hp-btn--secondary !min-h-[40px] !py-2 !px-4 text-xs"
            >
              Contact Legal & Compliance
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};

export default FooterSection;
