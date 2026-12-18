import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";
import { useSiteData } from "../context/SiteContext";
import { getAssetUrl } from "../services/api";
import {
  EXTRA_STORIES,
  RICH_STORIES_BY_SLUG,
  STORY_CATEGORIES
} from "../data/storiesInsightsData";

const DOMAIN_MAP = {
  "AUTOMOTIVE AUCTIONS": "Mobility & logistics",
  "CLOUD & DATA": "Healthcare platforms",
  "GLOBAL CAPABILITY CENTRE": "Restaurant operations"
};

const StoriesPage = () => {
  const { siteData } = useSiteData();
  const [selectedDomain, setSelectedDomain] = useState("All");

  // Merge live MongoDB case studies with domain metadata + additional flagship portfolio stories
  const dbCases = (siteData?.caseStudies || [])
    .filter((c) => c.isPublished !== false)
    .map((c) => {
      const rich = RICH_STORIES_BY_SLUG[c.slug] || {};
      return {
        ...rich,
        ...c,
        domain: rich.domain || DOMAIN_MAP[c.categoryTag] || "Technology products"
      };
    });

  const existingSlugs = new Set(dbCases.map((c) => c.slug));
  const allStories = [
    ...dbCases,
    ...EXTRA_STORIES.filter((s) => !existingSlugs.has(s.slug))
  ];

  const featuredStories = allStories.slice(0, 4);
  const filteredStories =
    selectedDomain === "All"
      ? allStories
      : allStories.filter((s) => s.domain === selectedDomain);

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Stories" }
        ]}
        eyebrow="CLIENT OUTCOMES"
        title="Client case studies"
        titleAccent="measured in business impact."
        description="From peak-traffic auction marketplaces and zero-downtime healthcare migrations to embedded QSR capability centres—explore what our engineering delivers in production."
        primaryCta={{ label: "Explore the stories", to: "#all-stories" }}
        secondaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
      />

      {/* 2. Flagship Outcomes */}
      <section id="featured-stories" className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 space-y-3">
            <span className="hp-eyebrow">FLAGSHIP OUTCOMES</span>
            <h2 className="text-[32px] md:text-[40px] font-semibold text-white">
              Featured client transformations.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredStories.map((cs) => (
              <Link
                key={cs.slug}
                to={`/stories/${cs.slug}`}
                className="group bg-[#080808] border border-white/10 hover:border-[#BE7BFF] transition-colors flex flex-col overflow-hidden"
              >
                <div className="relative h-[200px] bg-[#14141A] border-b border-white/10 overflow-hidden">
                  {cs.image && (
                    <img
                      src={getAssetUrl(cs.image)}
                      alt={cs.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <span className="absolute bottom-3 left-4 bg-[#080808]/90 border border-white/15 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white">
                    {cs.categoryTag || cs.industry}
                  </span>
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-white/60">
                        {cs.clientName}
                      </span>
                      <span className="font-mono text-sm font-bold text-[#00FEA8]">
                        {cs.metricValue} {cs.metricLabel}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold text-white group-hover:text-[#00FEA8] transition-colors">
                      {cs.title}
                    </h3>
                    <p className="text-sm leading-[1.6] text-white/75">
                      {cs.shortDescription}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#BE7BFF] group-hover:text-[#00FEA8]">
                    <span>Read the case study</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Quote Banner */}
      <section className="bg-[#080808] border-b border-white/10 py-14">
        <div className="hp-container max-w-[920px] space-y-4">
          <blockquote className="text-[24px] md:text-[32px] font-medium leading-[1.3] text-white">
            “We’ve got more done in the last 12 months than in the last 3 or 4 years.”
          </blockquote>
          <p className="text-sm font-semibold text-[#00FEA8]">
            Chris Green — CEO, Hungry Jack’s
          </p>
        </div>
      </section>

      {/* 4. Filterable All Stories */}
      <section id="all-stories" className="bg-[#101014] hp-dotted-bg hp-section border-b border-white/10">
        <div className="hp-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="hp-eyebrow">ALL STORIES</span>
              <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
                Filter by operating domain.
              </h2>
            </div>
            <span className="font-mono text-xs text-[#00FEA8]">
              Showing {filteredStories.length} of {allStories.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {STORY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedDomain(cat)}
                className={`px-3.5 py-2 text-xs font-semibold border transition-colors ${
                  selectedDomain === cat
                    ? "bg-[#AA00FF] border-[#AA00FF] text-white"
                    : "bg-[#080808] border-white/15 text-white/70 hover:border-[#BE7BFF]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStories.map((story) => (
              <Link
                key={story.slug}
                to={`/stories/${story.slug}`}
                className="group bg-[#080808] border border-white/10 hover:border-[#00FEA8] transition-colors p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/55">
                    {story.clientName} · {story.domain}
                  </p>
                  {story.metricValue && (
                    <p className="text-2xl font-bold text-[#00FEA8]">
                      {story.metricValue}{" "}
                      <span className="text-xs font-normal text-white/65">
                        {story.metricLabel}
                      </span>
                    </p>
                  )}
                  <h3 className="text-xl font-semibold text-white group-hover:text-[#00FEA8] transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-sm leading-[1.55] text-white/70">
                    {story.shortDescription}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE7BFF] group-hover:text-[#00FEA8]">
                  <span>View story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <CloseCtaSection
        eyebrow="BUILD YOUR NEXT OUTCOME"
        heading="Want similar results on your platform?"
        description="Tell us about your platform bottlenecks or growth goals. We will share relevant architecture patterns and a clear starting scope."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
        secondaryCta={{ label: "Explore All Services", to: "/all-services" }}
        showQuickForm
      />
    </PageShell>
  );
};

export default StoriesPage;
