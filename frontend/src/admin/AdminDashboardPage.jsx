import { useEffect, useState } from "react";
import {
  Award,
  Building2,
  CheckCircle2,
  Cpu,
  ExternalLink,
  HelpCircle,
  Image,
  Layout,
  LogOut,
  Mail,
  MessageSquareQuote,
  PanelBottom,
  PhoneCall,
  Sparkles,
  Star
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import {
  fetchFullHomepageData,
  updateHomepageSections
} from "../services/cmsService";

import HeaderManager from "./managers/HeaderManager";
import HeroManager from "./managers/HeroManager";
import ClientLogosManager from "./managers/ClientLogosManager";
import GreenlightManager from "./managers/GreenlightManager";
import CaseStudiesManager from "./managers/CaseStudiesManager";
import TestimonialsManager from "./managers/TestimonialsManager";
import ServicesManager from "./managers/ServicesManager";
import IndustriesManager from "./managers/IndustriesManager";
import WhySoftobizManager from "./managers/WhySoftobizManager";
import CategoryCmsSection from "./CategoryCmsSection";
import FaqManager from "./managers/FaqManager";
import {
  ContactCtaManager,
  FooterManager
} from "./managers/ContactFooterManager";
import EnquiriesManager from "./managers/EnquiriesManager";

const SIDEBAR_ITEMS = [
  { id: "hero", label: "A. Hero Section", icon: Sparkles },
  { id: "header", label: "B. Header & Nav", icon: Layout },
  { id: "categories", label: "Navbar Categories", icon: Layout },
  { id: "logos", label: "C. Client Logos", icon: Image },
  { id: "greenlight", label: "D. Greenlight", icon: Star },
  { id: "outcomes", label: "E. Client Outcomes", icon: Award },
  { id: "testimonials", label: "F. Testimonials", icon: MessageSquareQuote },
  { id: "services", label: "G. What We Engineer", icon: Cpu },
  { id: "industries", label: "H. Industries", icon: Building2 },
  { id: "why", label: "I. Why Softobiz", icon: CheckCircle2 },
  { id: "faq", label: "J. FAQ", icon: HelpCircle },
  { id: "cta", label: "K. Contact CTA", icon: PhoneCall },
  { id: "footer", label: "L. Footer", icon: PanelBottom },
  { id: "enquiries", label: "Enquiries Inbox", icon: Mail }
];

const AdminDashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("hero");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // State for singleton homepage sections
  const [homepage, setHomepage] = useState(null);
  // State for collection items
  const [clientLogos, setClientLogos] = useState([]);
  const [caseStudies, setCaseStudies] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [services, setServices] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [enquiries, setEnquiries] = useState([]);

  const showSuccess = (msg) => {
    setErrorMsg("");
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  const showError = (msg) => {
    setSuccessMsg("");
    setErrorMsg(msg);
  };

  const loadAllCmsData = async () => {
    try {
      setLoading(true);
      const data = await fetchFullHomepageData();
      setHomepage(data.homepage);
      setClientLogos(data.clientLogos);
      setCaseStudies(data.caseStudies);
      setTestimonials(data.testimonials);
      setServices(data.services);
      setIndustries(data.industries);
      setFaqs(data.faqs);

      const enqRes = await api.get("/enquiries");
      setEnquiries(enqRes.data.data || []);
    } catch (err) {
      showError("Failed to load CMS data from backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllCmsData();
  }, []);

  const handleSaveHomepageSection = async (partialPayload) => {
    try {
      setSaving(true);
      const res = await updateHomepageSections(partialPayload);
      setHomepage(res.data);
      showSuccess("Changes saved to MongoDB and live on homepage!");
    } catch (err) {
      showError(err.response?.data?.message || "Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  if (loading || !homepage) {
    return (
      <div className="min-h-screen bg-[#080808] text-white flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-white/70">
          <span className="h-5 w-5 rounded-full border-2 border-[#AA00FF] border-t-transparent animate-spin" />
          Loading CMS Dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 h-16 border-b border-white/10 bg-[#0A0A0E] px-4 lg:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="h-8 w-8 bg-[#AA00FF] flex items-center justify-center font-extrabold text-sm rounded-sm">
            S
          </span>
          <div>
            <h1 className="text-sm font-bold text-white leading-tight">
              Softobiz CMS Dashboard
            </h1>
            <p className="text-[11px] text-white/50">
              Signed in as {user?.email || "Admin"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("categories")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded transition-colors ${
              activeTab === "categories"
                ? "bg-[#00FEA8] text-black"
                : "border border-[#00FEA8]/60 text-[#00FEA8] hover:bg-[#00FEA8]/10"
            }`}
          >
            <Layout className="w-3.5 h-3.5" />
            <span>CMS Admin</span>
          </button>

          <Link
            to="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:border-[#00FEA8] hover:text-[#00FEA8] rounded transition-colors"
          >
            <span>View Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 px-3 py-1.5 text-xs font-semibold text-white rounded transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0A0A0E] p-3 lg:p-4 overflow-x-auto">
          <div className="flex lg:flex-col gap-1 min-w-max lg:min-w-0">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold rounded text-left transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-[#AA00FF]/20 text-white border border-[#AA00FF]/50"
                      : "text-white/65 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-[#00FEA8]" : "text-white/50"
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Section Editor */}
        <main className="flex-1 p-5 lg:p-8 max-w-5xl">
          {successMsg && (
            <div className="mb-6 bg-[#00FEA8]/10 border border-[#00FEA8]/40 text-[#00FEA8] px-4 py-3 text-sm rounded flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="mb-6 bg-red-500/10 border border-red-500/40 text-red-300 px-4 py-3 text-sm rounded">
              {errorMsg}
            </div>
          )}

          {activeTab === "hero" && (
            <HeroManager
              hero={homepage.hero}
              setHero={(hero) => setHomepage({ ...homepage, hero })}
              onSave={handleSaveHomepageSection}
              saving={saving}
              onError={showError}
            />
          )}

          {activeTab === "header" && (
            <HeaderManager
              header={homepage.header}
              setHeader={(header) => setHomepage({ ...homepage, header })}
              onSave={handleSaveHomepageSection}
              saving={saving}
              onError={showError}
            />
          )}

          {activeTab === "categories" && (
            <CategoryCmsSection
              onNotify={(msg, isErr) => (isErr ? showError(msg) : showSuccess(msg))}
            />
          )}

          {activeTab === "logos" && (
            <ClientLogosManager
              trustedBy={homepage.trustedBy}
              setTrustedBy={(trustedBy) =>
                setHomepage({ ...homepage, trustedBy })
              }
              logos={clientLogos}
              onSaveHeader={handleSaveHomepageSection}
              onRefresh={loadAllCmsData}
              onSuccess={showSuccess}
              onError={showError}
            />
          )}

          {activeTab === "greenlight" && (
            <GreenlightManager
              greenlight={homepage.greenlight}
              setGreenlight={(greenlight) =>
                setHomepage({ ...homepage, greenlight })
              }
              onSave={handleSaveHomepageSection}
              saving={saving}
              onError={showError}
            />
          )}

          {activeTab === "outcomes" && (
            <CaseStudiesManager
              sectionHeader={homepage.clientOutcomesSection}
              setSectionHeader={(clientOutcomesSection) =>
                setHomepage({ ...homepage, clientOutcomesSection })
              }
              caseStudies={caseStudies}
              onSaveHeader={handleSaveHomepageSection}
              onRefresh={loadAllCmsData}
              onSuccess={showSuccess}
              onError={showError}
            />
          )}

          {activeTab === "testimonials" && (
            <TestimonialsManager
              sectionHeader={homepage.testimonialsSection}
              setSectionHeader={(testimonialsSection) =>
                setHomepage({ ...homepage, testimonialsSection })
              }
              testimonials={testimonials}
              onSaveHeader={handleSaveHomepageSection}
              onRefresh={loadAllCmsData}
              onSuccess={showSuccess}
              onError={showError}
            />
          )}

          {activeTab === "services" && (
            <ServicesManager
              sectionHeader={homepage.servicesSection}
              setSectionHeader={(servicesSection) =>
                setHomepage({ ...homepage, servicesSection })
              }
              services={services}
              onSaveHeader={handleSaveHomepageSection}
              onRefresh={loadAllCmsData}
              onSuccess={showSuccess}
              onError={showError}
            />
          )}

          {activeTab === "industries" && (
            <IndustriesManager
              sectionHeader={homepage.industriesSection}
              setSectionHeader={(industriesSection) =>
                setHomepage({ ...homepage, industriesSection })
              }
              industries={industries}
              onSaveHeader={handleSaveHomepageSection}
              onRefresh={loadAllCmsData}
              onSuccess={showSuccess}
              onError={showError}
            />
          )}

          {activeTab === "why" && (
            <WhySoftobizManager
              whySoftobiz={homepage.whySoftobiz}
              setWhySoftobiz={(whySoftobiz) =>
                setHomepage({ ...homepage, whySoftobiz })
              }
              onSave={handleSaveHomepageSection}
              saving={saving}
              onError={showError}
            />
          )}

          {activeTab === "faq" && (
            <FaqManager
              sectionHeader={homepage.faqSection}
              setSectionHeader={(faqSection) =>
                setHomepage({ ...homepage, faqSection })
              }
              faqs={faqs}
              onSaveHeader={handleSaveHomepageSection}
              onRefresh={loadAllCmsData}
              onSuccess={showSuccess}
              onError={showError}
            />
          )}

          {activeTab === "cta" && (
            <ContactCtaManager
              contactCta={homepage.contactCta}
              setContactCta={(contactCta) =>
                setHomepage({ ...homepage, contactCta })
              }
              onSave={handleSaveHomepageSection}
              saving={saving}
              onError={showError}
            />
          )}

          {activeTab === "footer" && (
            <FooterManager
              footer={homepage.footer}
              setFooter={(footer) => setHomepage({ ...homepage, footer })}
              onSave={handleSaveHomepageSection}
              saving={saving}
              onError={showError}
            />
          )}

          {activeTab === "enquiries" && (
            <EnquiriesManager
              enquiries={enquiries}
              onRefresh={loadAllCmsData}
              onSuccess={showSuccess}
              onError={showError}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
