import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, MapPin, Plus, X } from "lucide-react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CloseCtaSection from "../components/CloseCtaSection";
import api from "../services/api";

const CAREERS_FAQS = [
  {
    question: "How does the interview process work at Softobiz?",
    answer:
      "We focus on practical system design, real code/architecture problem solving, and direct conversations with the engineering leads you will work with—no pointless brainteasers."
  },
  {
    question: "Where are your primary engineering hubs in India?",
    answer:
      "Our core delivery hubs are in Hyderabad (HITEC City), Mohali (Sebiz Square), and Kochi (Smart City), collaborating daily with client teams in Australia and the United States."
  },
  {
    question: "Do engineers work on long-lived client platforms or short projects?",
    answer:
      "You join embedded pods and capability centres building real enterprise products over multi-year roadmaps."
  }
];

const CareersPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);

  const [applyingJob, setApplyingJob] = useState(null);
  const [appForm, setAppForm] = useState({
    applicantName: "",
    email: "",
    phone: "",
    experience: "",
    resume: "",
    coverLetter: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [appSuccess, setAppSuccess] = useState("");
  const [appError, setAppError] = useState("");

  useEffect(() => {
    api
      .get("/jobs")
      .then((res) => {
        const list = (res.data?.data || []).filter((j) => j.isActive !== false);
        setJobs(list);
      })
      .catch(() => {})
      .finally(() => setLoadingJobs(false));
  }, []);

  const openApplyModal = (job) => {
    setApplyingJob(job);
    setAppSuccess("");
    setAppError("");
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setAppError("");
    if (
      !appForm.applicantName.trim() ||
      !appForm.email.trim() ||
      !appForm.phone.trim()
    ) {
      setAppError("Please fill in your name, email, and phone number.");
      return;
    }

    try {
      setSubmitting(true);
      await api.post("/applications", {
        job: applyingJob._id,
        ...appForm
      });
      setAppSuccess("Application submitted! Our talent team will review and reach out.");
      setAppForm({
        applicantName: "",
        email: "",
        phone: "",
        experience: "",
        resume: "",
        coverLetter: ""
      });
    } catch (err) {
      setAppError(
        err.response?.data?.message || "Failed to submit application. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageShell>
      {/* 1. Hero */}
      <PageHero
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Company", to: "/about-us" },
          { label: "Careers" }
        ]}
        eyebrow="CAREERS"
        title="Craft with ownership,"
        titleAccent="at enterprise scale."
        description="Join senior engineers, AI architects, and product builders shipping real systems across Australia, the United States, and India."
        primaryCta={{ label: "View Open Roles", to: "#open-roles" }}
        secondaryCta={{ label: "About Softobiz", to: "/about-us" }}
        bullets={[
          "Work directly with global product & technology leaders",
          "Build production AI, data platforms, and modern cloud systems",
          "Engineering hubs in Hyderabad, Mohali, and Kochi"
        ]}
      />

      {/* 2. Why Build Here */}
      <section id="why" className="bg-[#101014] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 space-y-3">
            <span className="hp-eyebrow">WHY BUILD HERE</span>
            <h2 className="text-[32px] md:text-[40px] font-semibold text-white">
              Engineering culture grounded in real ownership.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { number: "01", title: "Real Production Scope", detail: "Ship mission-critical platforms used by millions across retail, QSR, healthcare, and auctions." },
              { number: "02", title: "AI-Native Engineering", detail: "Work hands-on with Agentic AI, Greenlight verification, and modern cloud stacks." },
              { number: "03", title: "Direct Leadership Access", detail: "Flat engineering squads with direct mentorship from principal architects." },
              { number: "04", title: "Long-Lived Context", detail: "Stay with products and grow into technical leadership instead of jumping random gigs." }
            ].map((item) => (
              <div key={item.number} className="bg-[#080808] border border-white/10 p-6 space-y-2.5">
                <span className="font-mono text-sm font-bold text-[#00FEA8]">{item.number}</span>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-[1.55] text-white/75">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Where We Hire */}
      <section className="bg-[#080808] hp-section border-b border-white/10">
        <div className="hp-container">
          <div className="max-w-[760px] mb-10 space-y-3">
            <span className="hp-eyebrow">WHERE WE HIRE</span>
            <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
              Three engineering hubs in India.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                city: "Hyderabad (Headquarters)",
                address: "Aurobindo Galaxy, Knowledge City, HITEC City, Hyderabad 500081",
                focus: "Enterprise AI, Cloud Platforms & Executive Delivery"
              },
              {
                city: "Mohali",
                address: "IT C6, Sebiz Square, Sector 67, SAS Nagar, Punjab 160062",
                focus: "Product Engineering, Mobile, QA & Dedicated Pods"
              },
              {
                city: "Kochi",
                address: "Prestige Cyber Green 1, Block A, Smart City, Kochi 682042",
                focus: "Data Engineering, Modernisation & Global Capability Centres"
              }
            ].map((hub) => (
              <div key={hub.city} className="bg-[#14141A] border border-white/10 p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#00FEA8]">
                  <MapPin className="w-4 h-4" />
                  <h3 className="text-lg font-semibold text-white">{hub.city}</h3>
                </div>
                <p className="text-xs text-white/65 leading-relaxed">{hub.address}</p>
                <p className="text-xs font-medium text-[#BE7BFF]">{hub.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Open Roles (Live from MongoDB /api/jobs) */}
      <section id="open-roles" className="bg-[#101014] hp-dotted-bg hp-section border-b border-white/10">
        <div className="hp-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="hp-eyebrow">OPEN ROLES</span>
              <h2 className="text-[32px] md:text-[40px] font-semibold text-white">
                Current engineering &amp; AI openings.
              </h2>
            </div>
            <span className="font-mono text-xs text-[#00FEA8]">
              {jobs.length} active position{jobs.length === 1 ? "" : "s"}
            </span>
          </div>

          {loadingJobs ? (
            <div className="py-10 text-sm text-white/60">Loading open roles...</div>
          ) : jobs.length === 0 ? (
            <div className="bg-[#080808] border border-white/10 p-8 space-y-3">
              <p className="text-white/80">
                No specific listings are posted right now, but we always welcome strong engineers.
              </p>
              <Link to="/contact-us" className="hp-btn hp-btn--primary w-fit">
                <span>Send your profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {jobs.map((job) => (
                <div
                  key={job._id}
                  className="bg-[#080808] border border-white/10 hover:border-[#00FEA8] transition-colors p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="text-[#00FEA8] font-bold">
                        {job.department || "Engineering"}
                      </span>
                      <span className="text-white/30">·</span>
                      <span className="text-white/65">{job.location || "Hybrid"}</span>
                      <span className="text-white/30">·</span>
                      <span className="text-[#BE7BFF]">{job.jobType}</span>
                      {job.experience && (
                        <>
                          <span className="text-white/30">·</span>
                          <span className="text-white/65">{job.experience}</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-white">{job.title}</h3>
                    <p className="text-sm text-white/70 max-w-2xl">{job.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openApplyModal(job)}
                    className="hp-btn hp-btn--primary shrink-0"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Light FAQ */}
      <section className="bg-[#F6F1E4] text-[#06211A] hp-section">
        <div className="hp-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
          <div className="flex flex-col gap-4">
            <span className="hp-eyebrow hp-eyebrow--light">QUESTIONS, ANSWERED</span>
            <h2 className="text-[32px] font-semibold leading-[1.2] text-[#06211A]">
              Hiring &amp; engineering culture.
            </h2>
          </div>

          <div className="border-t border-x border-[#06211A]/15">
            {CAREERS_FAQS.map((faq, idx) => {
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

      {/* 6. CTA */}
      <CloseCtaSection
        eyebrow="JOIN THE TEAM"
        heading="Don't see your exact role listed?"
        description="Reach out and tell us what you build best—we are always looking for exceptional engineers and architects."
        primaryCta={{ label: "Contact Talent Team", to: "/contact-us" }}
        secondaryCta={{ label: "About Softobiz", to: "/about-us" }}
      />

      {/* Apply Modal */}
      {applyingJob && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setApplyingJob(null)}
          className="fixed inset-0 z-[80] bg-black/80 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0F0F0F] border border-white/20 max-w-lg w-full p-6 sm:p-7 relative max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setApplyingJob(null)}
              aria-label="Close"
              className="absolute top-4 right-4 h-9 w-9 flex items-center justify-center border border-white/15 text-white hover:border-[#BE7BFF]"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00FEA8]">
              APPLY FOR ROLE
            </span>
            <h3 className="text-xl font-semibold text-white mt-1 mb-4">
              {applyingJob.title}
            </h3>

            {appSuccess && (
              <div className="mb-4 flex items-center gap-2 bg-[#00FEA8]/10 border border-[#00FEA8]/40 text-[#00FEA8] px-3.5 py-2.5 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{appSuccess}</span>
              </div>
            )}

            {appError && (
              <div className="mb-4 bg-red-500/10 border border-red-500/40 text-red-300 px-3.5 py-2.5 text-xs">
                {appError}
              </div>
            )}

            <form onSubmit={handleApplySubmit} className="space-y-3.5">
              <input
                type="text"
                placeholder="Full Name *"
                value={appForm.applicantName}
                onChange={(e) =>
                  setAppForm({ ...appForm, applicantName: e.target.value })
                }
                className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
              />
              <input
                type="email"
                placeholder="Email Address *"
                value={appForm.email}
                onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Phone Number *"
                  value={appForm.phone}
                  onChange={(e) => setAppForm({ ...appForm, phone: e.target.value })}
                  className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
                />
                <input
                  type="text"
                  placeholder="Years of Experience"
                  value={appForm.experience}
                  onChange={(e) =>
                    setAppForm({ ...appForm, experience: e.target.value })
                  }
                  className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
                />
              </div>
              <input
                type="text"
                placeholder="Resume / LinkedIn / GitHub URL"
                value={appForm.resume}
                onChange={(e) => setAppForm({ ...appForm, resume: e.target.value })}
                className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
              />
              <textarea
                rows={3}
                placeholder="Brief note or cover letter"
                value={appForm.coverLetter}
                onChange={(e) =>
                  setAppForm({ ...appForm, coverLetter: e.target.value })
                }
                className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
              />
              <button
                type="submit"
                disabled={submitting}
                className="hp-btn hp-btn--primary w-full"
              >
                {submitting ? "Submitting..." : "Submit Application"}
              </button>
            </form>
          </div>
        </div>
      )}
    </PageShell>
  );
};

export default CareersPage;
