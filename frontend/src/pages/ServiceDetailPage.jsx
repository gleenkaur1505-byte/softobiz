import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";
import { SERVICE_PAGES_BY_SLUG } from "../data/servicesPagesData";
import { useSiteData } from "../context/SiteContext";

const ServiceDetailPage = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { siteData } = useSiteData();
  const [openFaq, setOpenFaq] = useState(0);

  const slug = pathname.replace(/^\/+|\/+$/g, "");
  const pageData =
    SERVICE_PAGES_BY_SLUG[slug] || SERVICE_PAGES_BY_SLUG["enterprise-ai-services"];

  // Also check if MongoDB has a matching Service record to enrich description
  const dbService = (siteData?.services || []).find(
    (s) => s.slug === slug || s.link === `/${slug}`
  );
  const proofCase = (siteData?.caseStudies || []).find(
    (c) => c.slug === pageData.proofSlug
  ) || (siteData?.caseStudies || [])[0];

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        heroImage="/assets/services-hero.jpg"
        heroImageAlt={pageData.title}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/all-services" },
          { label: pageData.eyebrow }
        ]}
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        titleAccent={pageData.titleAccent}
        description={dbService?.description || pageData.description}
        primaryCta={pageData.primaryCta}
        secondaryCta={pageData.secondaryCta}
        bullets={pageData.bullets}
      />

      {/* 2. What We Do Capabilities */}
      <section className="bg-[#101014] hp-dotted-bg hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[780px] mb-12 flex flex-col gap-4">
            <span className="hp-eyebrow">{pageData.capabilitiesTitle}</span>
            <h2 className="text-[32px] md:text-[42px] font-semibold leading-[1.2] text-white">
              {pageData.capabilitiesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pageData.capabilities.map((cap) => (
              <div
                key={cap.number}
                className="bg-[#080808] border border-white/10 hover:border-[#00FEA8]/60 transition-colors p-7 flex flex-col gap-3"
              >
                <span className="font-mono text-sm font-bold text-[#00FEA8]">
                  {cap.number}
                </span>
                <h3 className="text-[21px] font-semibold text-white">
                  {cap.title}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-white/75">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How Engagements Run / Stages */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 flex flex-col gap-3">
            <span className="hp-eyebrow">{pageData.stagesHeading}</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold leading-[1.2] text-white">
              Structured execution from week one.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pageData.stages.map((st, idx) => (
              <div
                key={idx}
                className="bg-[#14141A] border border-white/10 border-t-2 border-t-[#AA00FF] p-6 space-y-3"
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
                  {st.phase}
                </span>
                <h3 className="text-xl font-semibold text-white">{st.title}</h3>
                <p className="text-sm leading-[1.6] text-white/75">{st.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Outcomes Table */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-8 flex flex-col gap-3">
            <span className="hp-eyebrow">{pageData.tableHeading}</span>
            <h2 className="text-[28px] md:text-[36px] font-semibold text-white">
              Where this practice delivers measurable results.
            </h2>
          </div>

          <div className="overflow-x-auto border border-white/10 bg-[#080808]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
                  <th className="py-4 px-5">Sector</th>
                  <th className="py-4 px-5">Application</th>
                  <th className="py-4 px-5">Delivered Outcome</th>
                </tr>
              </thead>
              <tbody>
                {pageData.tableRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-white/[0.07] last:border-b-0 text-sm"
                  >
                    <td className="py-4 px-5 font-semibold text-white">{row.col1}</td>
                    <td className="py-4 px-5 text-white/75">{row.col2}</td>
                    <td className="py-4 px-5 font-medium text-[#00FEA8]">{row.col3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Proof Case Study + Related Services */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
          {proofCase && (
            <div className="bg-[#14141A] border border-white/10 p-8 space-y-4">
              <span className="hp-eyebrow">CLIENT PROOF</span>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#00FEA8]">
                {proofCase.clientName} · {proofCase.metricValue} {proofCase.metricLabel}
              </p>
              <h3 className="text-2xl font-semibold text-white">{proofCase.title}</h3>
              <p className="text-[15px] leading-[1.6] text-white/75">
                {proofCase.shortDescription}
              </p>
              <Link
                to={`/stories/${proofCase.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#BE7BFF] hover:text-[#00FEA8]"
              >
                <span>Read the case study</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          <div className="bg-[#14141A] border border-white/10 p-8 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
              RELATED CAPABILITIES
            </p>
            <div className="space-y-3">
              {pageData.relatedLinks.map((rel) => (
                <Link
                  key={rel.to}
                  to={rel.to}
                  className="flex items-center justify-between border border-white/10 bg-[#080808] px-4 py-3 text-sm font-medium text-white hover:border-[#00FEA8] hover:text-[#00FEA8] transition-colors"
                >
                  <span>{rel.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Light FAQ */}
      <section className="bg-[#F6F1E4] text-[#06211A] hp-section">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
          <div className="flex flex-col gap-4">
            <span className="hp-eyebrow hp-eyebrow--light">QUESTIONS, ANSWERED</span>
            <h2 className="text-[32px] font-semibold leading-[1.2] text-[#06211A]">
              Key questions about this practice.
            </h2>
            <button
              type="button"
              onClick={() => navigate("/contact-us")}
              className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#8800CC] hover:underline w-fit"
            >
              <span>Ask our architects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="border-t border-x border-[#06211A]/15">
            {pageData.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border-b border-[#06211A]/15">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 px-6 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[17px] font-semibold text-[#06211A]">
                      {faq.question}
                    </span>
                    <Plus
                      className={`w-5 h-5 shrink-0 text-[#8800CC] transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-[15px] leading-[1.6] text-[#333333]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Bottom CTA */}
      <CloseCtaSection
        eyebrow="START WITH THIS CAPABILITY"
        heading="Ready to scope your first milestone?"
        description="Speak directly with our senior engineering leads to scope architecture, timeline, and delivery options."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "View All Services", to: "/all-services" }}
        showQuickForm
      />
    </PageShell>
  );
};

export default ServiceDetailPage;
