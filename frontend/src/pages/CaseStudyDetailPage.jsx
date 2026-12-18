import { ArrowRight } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PageShell from "../components/PageShell";
import CloseCtaSection from "../components/CloseCtaSection";
import { useSiteData } from "../context/SiteContext";
import { getAssetUrl } from "../services/api";
import { EXTRA_STORIES, RICH_STORIES_BY_SLUG } from "../data/storiesInsightsData";

const CaseStudyDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { siteData } = useSiteData();

  const dbItem = (siteData?.caseStudies || []).find((c) => c.slug === slug);
  const extraItem = EXTRA_STORIES.find((s) => s.slug === slug);
  const richFallback =
    RICH_STORIES_BY_SLUG[slug] ||
    RICH_STORIES_BY_SLUG["pickles-auctions-growth-and-engagement"];

  const story = {
    ...richFallback,
    ...(extraItem || {}),
    ...(dbItem || {})
  };

  const allStories = [
    ...(siteData?.caseStudies || []),
    ...EXTRA_STORIES
  ].filter((item, idx, arr) => item.slug !== story.slug && arr.findIndex((x) => x.slug === item.slug) === idx);

  return (
    <PageShell>
      {/* 1. Split Case Study Hero */}
      <section className="bg-[#080808] border-b border-white/10 py-14 md:py-20">
        <div className="hp-container">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-[12.5px] text-white/55"
          >
            <Link to="/" className="hover:text-[#00FEA8]">Home</Link>
            <span className="text-white/30">/</span>
            <Link to="/stories" className="hover:text-[#00FEA8]">Stories</Link>
            <span className="text-white/30">/</span>
            <span className="text-white/85">{story.clientName}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[58fr_42fr] gap-10 lg:gap-12 items-center">
            <div className="space-y-6">
              <span className="hp-eyebrow">
                STORY · {story.categoryTag || story.industry}
              </span>
              <h1 className="text-[36px] md:text-[48px] lg:text-[54px] font-semibold leading-[1.1] text-white">
                {story.title}
              </h1>
              <p className="text-[17px] leading-[1.6] text-white/80 max-w-[60ch]">
                {story.shortDescription}
              </p>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/45">
                    CLIENT
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {story.clientName}
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/45">
                    INDUSTRY
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {story.categoryTag || story.industry}
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/45">
                    REGION
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {story.region || "Global"}
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/45">
                    PRACTICE LEAD
                  </p>
                  <p className="text-sm font-semibold text-[#00FEA8] mt-1">
                    {story.practiceLead || "Applied Engineering"}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#14141A] border border-white/10 overflow-hidden">
              {story.image && (
                <img
                  src={getAssetUrl(story.image)}
                  alt={story.title}
                  className="w-full h-[260px] object-cover border-b border-white/10"
                />
              )}
              <div className="grid grid-cols-2 gap-px bg-white/10">
                {(story.kpis || []).slice(0, 4).map((kpi, idx) => (
                  <div key={idx} className="bg-[#0D0D11] p-5">
                    <p className="text-2xl font-bold text-[#00FEA8]">{kpi.value}</p>
                    <p className="text-xs text-white/65 mt-1">{kpi.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Client */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10">
          <div>
            <span className="hp-eyebrow">THE CLIENT</span>
            <h2 className="text-[28px] md:text-[34px] font-semibold text-white mt-3">
              Context &amp; operating scale.
            </h2>
          </div>
          <p className="text-[16.5px] leading-[1.7] text-white/80">
            {story.clientOverview}
          </p>
        </div>
      </section>

      {/* 3. The Challenge */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 space-y-3">
            <span className="hp-eyebrow">THE CHALLENGE</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
              Where the platform needed to change.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(story.challenges || []).map((ch) => (
              <div key={ch.number} className="bg-[#080808] border border-white/10 p-6 space-y-2.5">
                <span className="font-mono text-xs font-bold text-[#BE7BFF]">
                  CHALLENGE {ch.number}
                </span>
                <h3 className="text-xl font-semibold text-white">{ch.title}</h3>
                <p className="text-sm leading-[1.6] text-white/75">{ch.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. What We Built */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 space-y-3">
            <span className="hp-eyebrow">WHAT WE BUILT</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
              Engineering architecture &amp; execution.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {(story.built || []).map((b) => (
              <div key={b.number} className="bg-[#14141A] border border-white/10 p-6 space-y-2.5">
                <span className="font-mono text-xs font-bold text-[#00FEA8]">{b.number}</span>
                <h3 className="text-lg font-semibold text-white">{b.title}</h3>
                <p className="text-sm leading-[1.55] text-white/75">{b.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Services Behind This Story + More Stories */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container space-y-12">
          <div>
            <span className="hp-eyebrow">SERVICES BEHIND THIS STORY</span>
            <div className="flex flex-wrap gap-3 mt-5">
              {(story.servicesUsed || []).map((srv) => (
                <Link
                  key={srv.to}
                  to={srv.to}
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#080808] px-4 py-2.5 text-sm font-medium text-white hover:border-[#00FEA8] hover:text-[#00FEA8] transition-colors"
                >
                  <span>{srv.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-2xl font-semibold text-white">More stories</h2>
              <button
                type="button"
                onClick={() => navigate("/stories")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00FEA8] hover:underline"
              >
                <span>All stories</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {allStories.slice(0, 3).map((other) => (
                <Link
                  key={other.slug}
                  to={`/stories/${other.slug}`}
                  className="bg-[#080808] border border-white/10 hover:border-[#BE7BFF] p-5 space-y-2 transition-colors"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#00FEA8]">
                    {other.clientName} · {other.metricValue}
                  </p>
                  <h3 className="text-lg font-semibold text-white">{other.title}</h3>
                  <p className="text-xs text-white/65 line-clamp-2">
                    {other.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <CloseCtaSection
        eyebrow="START A CONVERSATION"
        heading="Facing a similar platform challenge?"
        description="Speak with the engineering leads behind these transformations."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "All Stories", to: "/stories" }}
      />
    </PageShell>
  );
};

export default CaseStudyDetailPage;
