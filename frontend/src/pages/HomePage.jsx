import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { fetchFullHomepageData } from "../services/cmsService";
import Navbar from "../components/Navbar";
import HeroSection from "../sections/HeroSection";
import ClientLogosSection from "../sections/ClientLogosSection";
import GreenlightSection from "../sections/GreenlightSection";
import ClientOutcomesSection from "../sections/ClientOutcomesSection";
import TestimonialsSection from "../sections/TestimonialsSection";
import WhatWeEngineerSection from "../sections/WhatWeEngineerSection";
import IndustriesSection from "../sections/IndustriesSection";
import WhySoftobizSection from "../sections/WhySoftobizSection";
import FaqSection from "../sections/FaqSection";
import ContactCtaSection from "../sections/ContactCtaSection";
import FooterSection from "../sections/FooterSection";

const HomePage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const location = useLocation();

  const loadHomepage = async () => {
    try {
      setLoading(true);
      setError("");
      const result = await fetchFullHomepageData();
      setData(result);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load homepage content. Make sure the backend server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHomepage();
  }, []);

  // Scroll to hash section (e.g. /#services) once data finishes loading
  useEffect(() => {
    if (loading || !data?.homepage || !location.hash) return;
    const timer = setTimeout(() => {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [loading, data, location.hash]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080808] text-white flex flex-col items-center justify-center gap-4">
        <div className="h-8 w-8 rounded-full border-2 border-[#AA00FF] border-t-transparent animate-spin" />
        <p className="text-sm text-white/70">Loading Softobiz experience...</p>
      </div>
    );
  }

  if (error || !data?.homepage) {
    return (
      <div className="min-h-screen bg-[#080808] text-white flex flex-col items-center justify-center px-6 text-center gap-4">
        <h1 className="text-2xl font-semibold">Connection Error</h1>
        <p className="text-sm text-white/70 max-w-md">{error}</p>
        <button
          type="button"
          onClick={loadHomepage}
          className="hp-btn hp-btn--primary"
        >
          Retry
        </button>
      </div>
    );
  }

  const {
    homepage,
    clientLogos,
    caseStudies,
    testimonials,
    services,
    industries,
    faqs
  } = data;

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      {/* 1. Header and Navigation */}
      <Navbar header={homepage.header} />

      <main>
        {/* 2. Hero Section */}
        <HeroSection hero={homepage.hero} />

        {/* 3. Trusted By / Client Logos */}
        <ClientLogosSection
          eyebrow={homepage.trustedBy?.eyebrow}
          logos={clientLogos}
        />

        {/* 4. Greenlight Introduction */}
        <GreenlightSection greenlight={homepage.greenlight} />

        {/* 5. Client Outcomes */}
        <ClientOutcomesSection
          sectionHeader={homepage.clientOutcomesSection}
          caseStudies={caseStudies}
        />

        {/* 6. Testimonials */}
        <TestimonialsSection
          sectionHeader={homepage.testimonialsSection}
          testimonials={testimonials}
        />

        {/* 7. What We Engineer */}
        <WhatWeEngineerSection
          sectionHeader={homepage.servicesSection}
          services={services}
        />

        {/* 8. Industries We Serve */}
        <IndustriesSection
          sectionHeader={homepage.industriesSection}
          industries={industries}
        />

        {/* 9. Why Softobiz */}
        <WhySoftobizSection whySoftobiz={homepage.whySoftobiz} />

        {/* 10. Frequently Asked Questions */}
        <FaqSection sectionHeader={homepage.faqSection} faqs={faqs} />

        {/* 11. Contact CTA */}
        <ContactCtaSection contactCta={homepage.contactCta} />
      </main>

      {/* 12. Footer */}
      <FooterSection footer={homepage.footer} />
    </div>
  );
};

export default HomePage;
