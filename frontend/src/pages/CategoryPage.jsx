import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";
import { fetchCategoryBySlug } from "../services/cmsService";
import { getAssetUrl } from "../services/api";

const CategoryPage = () => {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchCategoryBySlug(slug);
        if (active) setCategory(data);
      } catch (err) {
        if (active) setError(err.response?.data?.message || "Category not found.");
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <section className="bg-[#080808] hp-section min-h-[60vh] flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-white/70">
          <span className="h-5 w-5 rounded-full border-2 border-[#00FEA8] border-t-transparent animate-spin" />
          Loading category...
        </div>
      </section>
    );
  }

  if (error || !category) {
    return (
      <section className="bg-[#080808] hp-section min-h-[60vh]">
        <div className="hp-container max-w-[720px] space-y-5">
          <span className="hp-eyebrow">CATEGORY NOT FOUND</span>
          <h1 className="text-[36px] md:text-[48px] font-semibold text-white">
            We couldn&apos;t find that category.
          </h1>
          <p className="text-base text-white/75">{error || "It may have been moved or deactivated."}</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link to="/" className="hp-btn hp-btn--primary">
              Return to Homepage
            </Link>
            <Link to="/all-services" className="hp-btn hp-btn--secondary">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const breadcrumbs = [{ label: "Home", to: "/" }];
  if (category.parent) {
    breadcrumbs.push({ label: category.parent.name, to: `/category/${category.parent.slug}` });
  }
  breadcrumbs.push({ label: category.name });

  const bannerSrc = category.bannerImage
    ? getAssetUrl(category.bannerImage)
    : category.image
    ? getAssetUrl(category.image)
    : "/assets/services-hero.jpg";

  return (
    <>
      <PageHero
        heroImage={bannerSrc}
        heroImageAlt={category.pageTitle || category.name}
        breadcrumbs={breadcrumbs}
        eyebrow={category.level?.toUpperCase()}
        title={category.pageTitle || category.name}
        description={category.description}
        primaryCta={{ label: "Talk to an Expert", to: "/contact-us" }}
      />

      {category.pageContent && (
        <section className="bg-[#101014] hp-section border-b border-white/10">
          <div className="hp-container max-w-[900px]">
            <div className="text-[16px] leading-[1.8] text-white/80 whitespace-pre-line">
              {category.pageContent}
            </div>
          </div>
        </section>
      )}

      {category.children?.length > 0 && (
        <section className="bg-[#080808] hp-dotted-bg hp-section border-b border-white/10">
          <div className="hp-container">
            <div className="max-w-[760px] mb-10 space-y-3">
              <span className="hp-eyebrow">EXPLORE {category.name.toUpperCase()}</span>
              <h2 className="text-[28px] md:text-[38px] font-semibold text-white">
                {category.level === "parent" ? "Subcategories" : "Specialized Offerings"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.children.map((child) => (
                <Link
                  key={child._id}
                  to={`/category/${child.slug}`}
                  className="group rounded-lg border border-white/10 bg-[#101014] p-6 hover:border-[#00FEA8]/60 transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    {child.image && (
                      <img
                        src={getAssetUrl(child.image)}
                        alt={child.name}
                        className="h-36 w-full object-cover rounded border border-white/10"
                      />
                    )}
                    <h3 className="text-xl font-semibold text-white group-hover:text-[#00FEA8] transition-colors">
                      {child.name}
                    </h3>
                    {child.description && (
                      <p className="text-sm text-white/70 leading-relaxed">{child.description}</p>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#00FEA8]">
                    Explore <ArrowRight size={15} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CloseCtaSection />
    </>
  );
};

export default CategoryPage;
