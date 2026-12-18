import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { navigateToLink } from "../utils/navigation";
import { useSiteData } from "../context/SiteContext";

const SERVICE_PATHS = [
  "/all-services",
  "/services",
  "/enterprise-ai-services",
  "/ai-strategy-and-consulting",
  "/agentic-ai",
  "/scaled-genai-and-ai-platforms",
  "/generative-ai-solutions",
  "/ai-managed-services",
  "/ai-upskilling-and-training",
  "/computer-vision",
  "/ai-transformation",
  "/data-and-analytics",
  "/data-and-cloud-transformation",
  "/data-and-analytics-services",
  "/infrastructure-and-platforms",
  "/bi-and-visualization",
  "/service-cloud",
  "/application-modernisation",
  "/cloud-optimization",
  "/it-strategy-and-enterprise-architecture",
  "/devsecops",
  "/digital-transformation",
  "/service-gcc",
  "/global-capability-centres",
  "/dedicated-delivery-pod",
  "/multi-team-capability-centre",
  "/full-offshore-function",
  "/how-we-deliver"
];

const INDUSTRY_PATHS = [
  "/industries",
  "/qsr",
  "/retail-and-e-commerce",
  "/healthcare",
  "/automotive",
  "/technology-and-saas",
  "/media-and-marketing",
  "/banking-and-financial-services"
];

const SOLUTION_PATHS = [
  "/ai-greenlight",
  "/greenlight-engineer",
  "/greenlight-enterprise",
  "/greenlight-operations",
  "/solutions-catalog",
  "/ai-readiness-assessment",
  "/genai-prototype-in-30-days",
  "/set-up-a-gcc-in-90-days",
  "/rpa-pilot-in-6-weeks"
];

const COMPANY_PATHS = ["/about-us", "/partners", "/careers"];

const isNavItemActive = (item, pathname) => {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const link = (item.link || "").replace(/\/+$/, "") || "/";
  if (link !== "/" && cleanPath === link) return true;

  const label = (item.label || "").toLowerCase();
  if (label === "services" && SERVICE_PATHS.includes(cleanPath)) return true;
  if (label === "industries" && INDUSTRY_PATHS.includes(cleanPath)) return true;
  if (label === "solutions" && SOLUTION_PATHS.includes(cleanPath)) return true;
  if (label === "stories" && cleanPath.startsWith("/stories")) return true;
  if (label === "insights" && cleanPath.startsWith("/insights")) return true;
  if (label === "company" && COMPANY_PATHS.includes(cleanPath)) return true;
  return false;
};

const Navbar = ({ header }) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { categoryTree } = useSiteData() || {};

  // Use dynamic 3-level Category Tree from MongoDB when available, otherwise fallback to header.navItems
  const navItems =
    categoryTree && categoryTree.length > 0
      ? categoryTree.map((parent) => ({
          label: parent.name,
          link: `/category/${parent.slug}`,
          hasDropdown: (parent.children || []).length > 0,
          columns: (parent.children || []).map((sub) => ({
            heading: sub.name,
            subtitle: sub.description || "",
            title: sub.name,
            titleLink: `/category/${sub.slug}`,
            items:
              sub.children && sub.children.length > 0
                ? sub.children.map((subSub) => ({
                    label: subSub.name,
                    link: `/category/${subSub.slug}`,
                    subtitle: subSub.description || "",
                    description: subSub.description || ""
                  }))
                : [{ label: `Explore ${sub.name}`, link: `/category/${sub.slug}`, subtitle: sub.description || "", description: sub.description || "" }]
          }))
        }))
      : header?.navItems || [];

  const handleLinkClick = (url) => {
    navigateToLink(url, navigate, () => {
      setOpenDropdown(null);
      setMobileOpen(false);
    });
  };

  const activeNav = openDropdown !== null ? navItems[openDropdown] : null;
  const activeColCount = activeNav?.columns?.length || 1;
  const gridColsClass =
    activeColCount >= 4
      ? "grid-cols-2 lg:grid-cols-4"
      : activeColCount === 3
      ? "grid-cols-2 lg:grid-cols-3"
      : activeColCount === 2
      ? "grid-cols-2"
      : "grid-cols-1";

  return (
    <header
      className="sticky top-0 z-[60] border-b border-white/[0.08] bg-[#080808]"
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <div className="max-w-[1320px] mx-auto flex h-[70px] min-[1181px]:h-[80px] items-center justify-between gap-x-[34px] px-6 min-[1181px]:px-12">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <BrandLogo logoUrl={header?.logoUrl} logoText={header?.logoText || "Softobiz"} />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden min-[1181px]:flex ml-auto items-center gap-1">
          {navItems.map((item, idx) => {
            const hasDrop = item.hasDropdown && item.columns?.length > 0;
            const isOpen = openDropdown === idx;
            const isActive = isNavItemActive(item, pathname);

            return (
              <div
                key={idx}
                onMouseEnter={() => setOpenDropdown(hasDrop ? idx : null)}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => handleLinkClick(item.link)}
                  className={`inline-flex items-center gap-1.5 px-[14px] py-[10px] text-[14.5px] font-medium border-b-2 transition-colors ${
                    isOpen || isActive
                      ? "text-white border-[#00FEA8]"
                      : "text-white/[0.72] border-transparent hover:text-white hover:border-[#00FEA8]"
                  }`}
                >
                  <span>{item.label}</span>
                  {hasDrop && (
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isOpen ? "rotate-180 text-[#00FEA8]" : ""
                      }`}
                    />
                  )}
                </button>
              </div>
            );
          })}
        </nav>

        {/* Right Desktop CTA */}
        <div className="hidden min-[1181px]:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick(header?.ctaLink || "/contact-us")}
            className="inline-flex items-center gap-2.5 rounded-[4px] border border-white/[0.28] px-5 py-[11px] text-[14.5px] font-semibold text-white hover:border-[#BE7BFF] hover:bg-[#BE7BFF]/10 transition-colors"
          >
            <span>{header?.ctaText || "Talk to an Expert"}</span>
            <ArrowRight className="w-4 h-4 text-[#BE7BFF]" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="min-[1181px]:hidden h-11 w-11 flex items-center justify-center border border-white/15 text-white hover:border-[#BE7BFF]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Desktop Full-Width Dropdown Panel */}
      {openDropdown !== null &&
        activeNav?.hasDropdown &&
        activeNav?.columns?.length > 0 && (
          <div className="hidden min-[1181px]:block absolute left-0 right-0 top-full z-50 border-b border-white/10 bg-[#0A0A0E] shadow-2xl">
            <div className="max-w-[1320px] mx-auto px-10 py-8">
              <div className={`grid ${gridColsClass} gap-8`}>
                {activeNav.columns.map((col, cIdx) => (
                  <div key={cIdx}>
                    <div className="mb-3 pb-2 border-b border-white/[0.08]">
                      {col.link ? (
                        <button
                          type="button"
                          onClick={() => handleLinkClick(col.link)}
                          className="text-left text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#BE7BFF] hover:text-[#00FEA8] transition-colors"
                        >
                          {col.heading}
                        </button>
                      ) : (
                        <p className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#BE7BFF]">
                          {col.heading}
                        </p>
                      )}
                      {col.subtitle && (
                        <p className="text-[12px] text-white/50 mt-1">
                          {col.subtitle}
                        </p>
                      )}
                    </div>
                    <ul className="space-y-2.5">
                      {(col.items || []).map((sub, sIdx) => (
                        <li key={sIdx}>
                          <button
                            type="button"
                            onClick={() => handleLinkClick(sub.link)}
                            className="group text-left block w-full"
                          >
                            <span className="block text-[14px] font-medium text-white/85 group-hover:text-[#00FEA8] transition-colors">
                              {sub.label}
                            </span>
                            {sub.subtitle && (
                              <span className="block text-[12px] text-white/45 group-hover:text-white/65 transition-colors">
                                {sub.subtitle}
                              </span>
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {activeNav.bottomLinks?.length > 0 && (
                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-6">
                  {activeNav.bottomLinks.map((bLink, bIdx) => (
                    <button
                      key={bIdx}
                      type="button"
                      onClick={() => handleLinkClick(bLink.link)}
                      className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-white hover:text-[#00FEA8] transition-colors"
                    >
                      <span>{bLink.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#BE7BFF]" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="min-[1181px]:hidden border-t border-white/10 bg-[#0A0A0E] px-6 py-5 max-h-[82vh] overflow-y-auto">
          <div className="space-y-2">
            {navItems.map((item, idx) => {
              const hasDrop = item.hasDropdown && item.columns?.length > 0;
              const isExpanded = mobileExpanded === idx;

              return (
                <div key={idx} className="border-b border-white/[0.07] pb-2">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        hasDrop
                          ? setMobileExpanded(isExpanded ? null : idx)
                          : handleLinkClick(item.link)
                      }
                      className="w-full flex items-center justify-between py-2.5 text-[15px] font-medium text-white"
                    >
                      <span>{item.label}</span>
                      {hasDrop && (
                        <ChevronDown
                          className={`w-4 h-4 text-white/60 transition-transform ${
                            isExpanded ? "rotate-180 text-[#00FEA8]" : ""
                          }`}
                        />
                      )}
                    </button>
                  </div>

                  {hasDrop && isExpanded && (
                    <div className="pl-3 pb-3 space-y-4">
                      {item.link && (
                        <button
                          type="button"
                          onClick={() => handleLinkClick(item.link)}
                          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#00FEA8]"
                        >
                          <span>All {item.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {item.columns.map((col, cIdx) => (
                        <div key={cIdx}>
                          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#BE7BFF] mb-1.5">
                            {col.heading}
                          </p>
                          <div className="space-y-1.5">
                            {(col.items || []).map((sub, sIdx) => (
                              <button
                                key={sIdx}
                                type="button"
                                onClick={() => handleLinkClick(sub.link)}
                                className="block text-left text-[13.5px] text-white/75 hover:text-[#00FEA8]"
                              >
                                {sub.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick(header?.ctaLink || "/contact-us")}
            className="mt-5 w-full hp-btn hp-btn--primary"
          >
            <span>{header?.ctaText || "Talk to an Expert"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
