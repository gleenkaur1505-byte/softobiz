import { ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import PageShell from "../components/PageShell";
import CloseCtaSection from "../components/CloseCtaSection";
import { INSIGHTS_ARTICLES } from "../data/storiesInsightsData";

const InsightDetailPage = () => {
  const { slug } = useParams();
  const article =
    INSIGHTS_ARTICLES.find((a) => a.slug === slug) || INSIGHTS_ARTICLES[0];
  const related = INSIGHTS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <PageShell>
      {/* 1. Article Hero */}
      <section className="bg-[#080808] border-b border-white/10 py-14 md:py-20">
        <div className="hp-container max-w-[960px] space-y-5">
          <nav className="flex items-center gap-2 text-[12.5px] text-white/55">
            <Link to="/" className="hover:text-[#00FEA8]">Home</Link>
            <span className="text-white/30">/</span>
            <Link to="/insights" className="hover:text-[#00FEA8]">Insights</Link>
            <span className="text-white/30">/</span>
            <span className="text-white/85">{article.type}</span>
          </nav>

          <span className="hp-eyebrow">{article.category}</span>
          <h1 className="text-[34px] md:text-[46px] lg:text-[52px] font-semibold leading-[1.12] text-white">
            {article.title}
          </h1>
          <p className="text-[17px] leading-[1.6] text-white/75">
            {article.shortDescription}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-3 text-xs text-white/55 font-mono">
            <span>{article.author}</span>
            <span>·</span>
            <span>{article.readTime}</span>
            <span>·</span>
            <span>{article.publishedDate}</span>
          </div>
        </div>
      </section>

      {/* 2. Article Body + Sticky Sidebar */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-12 items-start">
          <div className="space-y-8">
            {article.takeaways?.length > 0 && (
              <div className="bg-[#14141A] border border-white/10 border-l-2 border-l-[#00FEA8] p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#00FEA8]">
                  KEY TAKEAWAYS
                </p>
                <ul className="space-y-2.5">
                  {article.takeaways.map((t, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-[1.6] text-white/85">
                      <span className="mt-2 h-1.5 w-1.5 bg-[#00FEA8] shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(article.sections || []).map((sec) => (
              <div key={sec.id} id={sec.id} className="space-y-3 pt-2">
                <h2 className="text-2xl font-semibold text-white">{sec.heading}</h2>
                <p className="text-[16px] leading-[1.7] text-white/78">{sec.body}</p>
              </div>
            ))}
          </div>

          {/* Sticky Right Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="bg-[#14141A] border border-white/10 p-6 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
                ON THIS PAGE
              </p>
              <ul className="space-y-2">
                {(article.sections || []).map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-sm text-white/75 hover:text-[#00FEA8] transition-colors"
                    >
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#14141A] border border-white/10 border-t-2 border-t-[#AA00FF] p-6 space-y-3">
              <span className="font-mono text-[11px] font-bold text-[#00FEA8]">
                PACKAGED OFFER
              </span>
              <h3 className="text-xl font-semibold text-white">
                AI Readiness Assessment
              </h3>
              <p className="text-xs leading-[1.6] text-white/70">
                Score your data, systems, and priority AI use cases in two weeks.
              </p>
              <Link
                to="/ai-readiness-assessment"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#BE7BFF] hover:text-[#00FEA8]"
              >
                <span>Explore offer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Keep Reading */}
      <section className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container space-y-6">
          <span className="hp-eyebrow">KEEP READING</span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/insights/${item.slug}`}
                className="bg-[#080808] border border-white/10 hover:border-[#BE7BFF] p-6 space-y-2.5 transition-colors"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#00FEA8]">
                  {item.type}
                </span>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-xs text-white/65 line-clamp-2">{item.shortDescription}</p>
              </Link>
            ))}

            <Link
              to="/insights"
              className="bg-[#14141A] border border-white/10 hover:border-[#00FEA8] p-6 flex flex-col justify-between transition-colors"
            >
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#BE7BFF]">
                  INSIGHTS HUB
                </span>
                <h3 className="text-lg font-semibold text-white">
                  Back to all guides &amp; diagnostics
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase text-[#00FEA8]">
                <span>Insights Hub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <CloseCtaSection
        eyebrow="NEXT STEPS"
        heading="Bring this framework to your roadmap."
        description="Speak with our architects about putting these patterns into production."
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
      />
    </PageShell>
  );
};

export default InsightDetailPage;
