import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import api from "../services/api";
import { INSIGHTS_ARTICLES } from "../data/storiesInsightsData";

const InsightsPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subError, setSubError] = useState("");

  useEffect(() => {
    api
      .get("/blogs")
      .then((res) => {
        const list = (res.data?.data || []).filter((b) => b.isPublished !== false);
        setBlogs(list);
      })
      .catch(() => {});
  }, []);

  const mergedArticles = [
    ...INSIGHTS_ARTICLES,
    ...blogs
      .filter((b) => !INSIGHTS_ARTICLES.some((a) => a.slug === b.slug))
      .map((b) => ({
        slug: b.slug,
        category: (b.category || "TECHNOLOGY").toUpperCase(),
        type: "Article",
        readTime: "5 min read",
        title: b.title,
        shortDescription: b.shortDescription
      }))
  ];

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setSubError("");
    if (!email.trim() || !email.includes("@")) {
      setSubError("Please enter a valid work email.");
      return;
    }
    try {
      await api.post("/enquiries", {
        name: "Insights Subscriber",
        email,
        subject: "Insights Newsletter Subscription",
        message: `Subscribed ${email} from /insights.`
      });
      setSubscribed(true);
      setEmail("");
    } catch {
      setSubError("Unable to subscribe right now.");
    }
  };

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Insights" }
        ]}
        eyebrow="INSIGHTS"
        title="Engineering perspectives,"
        titleAccent="playbooks, and diagnostics."
        description="Practical guidance on enterprise AI governance, AI-assisted software delivery, data foundations, and launching high-retention Global Capability Centres."
        primaryCta={{ label: "Take the Readiness Scorecard", to: "/insights/agentic-ai-readiness-scorecard" }}
        secondaryCta={{ label: "Explore Articles", to: "#featured" }}
      />

      {/* Topic Chip Strip */}
      <section className="bg-[#080808] border-b border-white/10 py-5">
        <div className="hp-container flex flex-wrap items-center gap-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/45 mr-2">
            TOPICS
          </span>
          {[
            { label: "AI Transformation", to: "/insights/buy-vs-build-ai" },
            { label: "Applied Engineering", to: "/insights/ai-dlc-governance-in-production" },
            { label: "Agentic Operations", to: "/insights/agentic-operations-beyond-rpa" },
            { label: "GCC Playbooks", to: "/insights/gcc-90-day-playbook" },
            { label: "Readiness Scorecard", to: "/insights/agentic-ai-readiness-scorecard" }
          ].map((chip) => (
            <Link
              key={chip.to}
              to={chip.to}
              className="border border-white/15 bg-[#14141A] px-3.5 py-1.5 text-xs font-semibold text-white/80 hover:border-[#00FEA8] hover:text-[#00FEA8] transition-colors"
            >
              {chip.label}
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Featured This Quarter */}
      <section id="featured" className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 space-y-3">
            <span className="hp-eyebrow">FEATURED THIS QUARTER</span>
            <h2 className="text-[32px] md:text-[40px] font-semibold text-white">
              Guides written from production delivery.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {mergedArticles.slice(0, 3).map((item) => (
              <Link
                key={item.slug}
                to={`/insights/${item.slug}`}
                className="group bg-[#080808] border border-white/10 hover:border-[#BE7BFF] transition-colors p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em]">
                    <span className="text-[#00FEA8]">{item.type}</span>
                    <span className="text-white/45">{item.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-[#00FEA8] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.6] text-white/75">
                    {item.shortDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#BE7BFF] group-hover:text-[#00FEA8]">
                  <span>Read guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Articles and Guides */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
          <div className="space-y-4">
            <span className="hp-eyebrow">ARTICLES AND GUIDES</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold leading-[1.2] text-white">
              Clear frameworks before the architecture lock-in.
            </h2>
            <p className="text-[15.5px] leading-[1.6] text-white/70">
              No vendor hype—only operational patterns we verify with enterprise engineering and executive leaders.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {mergedArticles.map((art, idx) => (
              <Link
                key={art.slug}
                to={`/insights/${art.slug}`}
                className="group py-5 flex items-start justify-between gap-4 hover:bg-white/[0.02] px-2 transition-colors"
              >
                <div className="flex gap-4 items-start">
                  <span className="font-mono text-sm font-bold text-[#00FEA8] pt-1">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#BE7BFF]">
                      {art.category}
                    </p>
                    <h3 className="text-lg font-semibold text-white group-hover:text-[#00FEA8] transition-colors mt-1">
                      {art.title}
                    </h3>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-[#00FEA8] shrink-0 mt-2" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Test Where You Stand (Diagnostics) */}
      <section id="assess" className="bg-[#101014] hp-dotted-bg hp-section border-b border-white/10">
        <div className="hp-container space-y-8">
          <div className="max-w-[760px] space-y-3">
            <span className="hp-eyebrow">TEST WHERE YOU STAND</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
              Interactive diagnostics &amp; assessments.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#080808] border border-white/10 border-l-2 border-l-[#00FEA8] p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold text-[#00FEA8]">
                  3 MINUTES · SELF-SERVE DIAGNOSTIC
                </span>
                <h3 className="text-2xl font-semibold text-white">
                  Agentic AI Readiness Scorecard
                </h3>
                <p className="text-sm leading-[1.6] text-white/75">
                  Answer 10 structured questions across strategy, data, integration, verification, and delivery to uncover your biggest readiness gap immediately. No form required.
                </p>
              </div>
              <Link
                to="/insights/agentic-ai-readiness-scorecard"
                className="hp-btn hp-btn--primary w-fit"
              >
                <span>Start Scorecard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-[#080808] border border-white/10 border-l-2 border-l-[#AA00FF] p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold text-[#BE7BFF]">
                  2 WEEKS · ARCHITECT-LED OFFER
                </span>
                <h3 className="text-2xl font-semibold text-white">
                  Enterprise AI Readiness Assessment
                </h3>
                <p className="text-sm leading-[1.6] text-white/75">
                  Have our principal architects score your live systems, rank your top use cases by ROI, and deliver an execution blueprint in 10 business days.
                </p>
              </div>
              <Link
                to="/ai-readiness-assessment"
                className="hp-btn hp-btn--secondary w-fit"
              >
                <span>Explore Assessment</span>
                <ArrowRight className="w-4 h-4 text-[#BE7BFF]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Newsletter & Executive Session Split CTA */}
      <section className="bg-[#080808] border-t-4 border-[#AA00FF] hp-section">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div className="space-y-4">
            <span className="hp-eyebrow">EXECUTIVE BRIEFINGS</span>
            <h2 className="text-[32px] md:text-[42px] font-semibold leading-[1.15] text-white">
              Quarterly engineering notes—not weekly spam.
            </h2>
            <p className="text-[16px] leading-[1.6] text-white/75 max-w-[540px]">
              Get new Greenlight playbooks, case study breakdowns, and practical AI engineering patterns directly from our architecture group.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="bg-[#14141A] border border-white/10 p-7 space-y-4"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#BE7BFF]">
              SUBSCRIBE TO INSIGHTS
            </p>

            {subscribed && (
              <div className="flex items-center gap-2 bg-[#00FEA8]/10 border border-[#00FEA8]/40 text-[#00FEA8] px-3.5 py-2.5 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Subscribed! Thank you for joining Softobiz Insights.</span>
              </div>
            )}

            {subError && (
              <div className="bg-red-500/10 border border-red-500/40 text-red-300 px-3.5 py-2.5 text-xs">
                {subError}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email"
                className="flex-1 bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
              />
              <button type="submit" className="hp-btn hp-btn--primary">
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </section>
    </PageShell>
  );
};

export default InsightsPage;
