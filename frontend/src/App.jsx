import { Link, Route, Routes } from "react-router-dom";
import { SiteProvider } from "./context/SiteContext";
import ScrollToTop from "./components/ScrollToTop";
import MainLayout from "./components/MainLayout";
import PageShell from "./components/PageShell";
import ProtectedRoute from "./components/ProtectedRoute";

import HomePage from "./pages/HomePage";
import ContactPage from "./pages/ContactPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboardPage from "./admin/AdminDashboardPage";

import AllServicesPage from "./pages/AllServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import IndustriesHubPage from "./pages/IndustriesHubPage";
import IndustryDetailPage from "./pages/IndustryDetailPage";
import GreenlightHubPage from "./pages/GreenlightHubPage";
import GreenlightTrackPage from "./pages/GreenlightTrackPage";
import SolutionsCatalogPage from "./pages/SolutionsCatalogPage";
import PackagedOfferPage from "./pages/PackagedOfferPage";
import StoriesPage from "./pages/StoriesPage";
import CaseStudyDetailPage from "./pages/CaseStudyDetailPage";
import InsightsPage from "./pages/InsightsPage";
import ReadinessScorecardPage from "./pages/ReadinessScorecardPage";
import InsightDetailPage from "./pages/InsightDetailPage";
import AboutUsPage from "./pages/AboutUsPage";
import HowWeDeliverPage from "./pages/HowWeDeliverPage";
import PartnersPage from "./pages/PartnersPage";
import CareersPage from "./pages/CareersPage";
import LegalPage from "./pages/LegalPage";
import CategoryPage from "./pages/CategoryPage";

const SERVICE_DETAIL_ROUTES = [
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
  "/full-offshore-function"
];

const INDUSTRY_DETAIL_ROUTES = [
  "/qsr",
  "/retail-and-e-commerce",
  "/healthcare",
  "/automotive",
  "/technology-and-saas",
  "/media-and-marketing",
  "/banking-and-financial-services"
];

const PACKAGED_OFFER_ROUTES = [
  "/ai-readiness-assessment",
  "/genai-prototype-in-30-days",
  "/set-up-a-gcc-in-90-days",
  "/rpa-pilot-in-6-weeks"
];

const LEGAL_ROUTES = [
  "/privacy-policy",
  "/terms-of-use",
  "/cookie-preferences",
  "/refund-policy",
  "/modern-slavery-policy"
];

const NotFoundPage = () => (
  <PageShell>
    <section className="bg-[#080808] hp-section">
      <div className="hp-container max-w-[720px] space-y-5">
        <span className="hp-eyebrow">404 · PAGE NOT FOUND</span>
        <h1 className="text-[36px] md:text-[48px] font-semibold text-white">
          That page could not be found.
        </h1>
        <p className="text-base text-white/75">
          Explore our homepage, services directory, or get in touch with our team directly.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Link to="/" className="hp-btn hp-btn--primary">
            Return to Homepage
          </Link>
          <Link to="/all-services" className="hp-btn hp-btn--secondary">
            Explore All Services
          </Link>
        </div>
      </div>
    </section>
  </PageShell>
);

const App = () => {
  return (
    <SiteProvider>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />

        {/* Services Hub & Individual Service Pages */}
        <Route path="/all-services" element={<AllServicesPage />} />
        <Route path="/services" element={<AllServicesPage />} />
        {SERVICE_DETAIL_ROUTES.map((path) => (
          <Route key={path} path={path} element={<ServiceDetailPage />} />
        ))}

        {/* Industries Hub & Individual Industry Pages */}
        <Route path="/industries" element={<IndustriesHubPage />} />
        {INDUSTRY_DETAIL_ROUTES.map((path) => (
          <Route key={path} path={path} element={<IndustryDetailPage />} />
        ))}

        {/* Solutions, Greenlight & Packaged Offers */}
        <Route path="/ai-greenlight" element={<GreenlightHubPage />} />
        <Route path="/greenlight-engineer" element={<GreenlightTrackPage />} />
        <Route path="/greenlight-enterprise" element={<GreenlightTrackPage />} />
        <Route path="/greenlight-operations" element={<GreenlightTrackPage />} />
        <Route path="/solutions-catalog" element={<SolutionsCatalogPage />} />
        {PACKAGED_OFFER_ROUTES.map((path) => (
          <Route key={path} path={path} element={<PackagedOfferPage />} />
        ))}

        {/* Stories & Case Study Detail */}
        <Route path="/stories" element={<StoriesPage />} />
        <Route path="/stories/:slug" element={<CaseStudyDetailPage />} />

        {/* Insights, Readiness Scorecard & Articles */}
        <Route path="/insights" element={<InsightsPage />} />
        <Route
          path="/insights/agentic-ai-readiness-scorecard"
          element={<ReadinessScorecardPage />}
        />
        <Route path="/insights/:slug" element={<InsightDetailPage />} />

        {/* Company & Contact */}
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/how-we-deliver" element={<HowWeDeliverPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact-us" element={<ContactPage />} />

          {/* Legal Pages */}
          {LEGAL_ROUTES.map((path) => (
            <Route key={path} path={path} element={<LegalPage />} />
          ))}

          {/* Dynamic 3-level Category Pages */}
          <Route path="/category/:slug" element={<CategoryPage />} />

          {/* Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* CMS Admin */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </SiteProvider>
  );
};

export default App;
