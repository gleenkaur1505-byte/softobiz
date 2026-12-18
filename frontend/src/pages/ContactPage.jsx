import { useState } from "react";
import { ArrowLeft, CheckCircle2, MapPin, Send } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ClientLogosSection from "../sections/ClientLogosSection";
import { useSiteData } from "../context/SiteContext";

const ContactPage = () => {
  const { siteData } = useSiteData();
  const homepage = siteData?.homepage;
  const clientLogos = siteData?.clientLogos || [];
  const offices = homepage?.footer?.offices || [];

  const [selectedOffice, setSelectedOffice] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setErrorMsg("Please fill in your name, email, subject, and message.");
      return;
    }

    try {
      setSubmitting(true);
      await api.post("/enquiries", form);
      setSuccessMsg("Thank you! Our engineering team has received your enquiry.");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to submit enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 1. Contact Split Hero + Form */}
        <section id="contact" className="hp-section border-b border-white/10">
          <div className="hp-container">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#00FEA8] mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to homepage</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-start">
              <div className="flex flex-col gap-5">
                <span className="hp-eyebrow">TALK TO AN EXPERT</span>
                <h1 className="text-[36px] lg:text-[52px] font-semibold leading-[1.15]">
                  Start with your first{" "}
                  <span className="text-[#00FEA8]">Greenlight</span> use case.
                </h1>
                <p className="text-[17px] leading-[1.6] text-white/75">
                  Share your software delivery, enterprise AI, data, or Global Capability Centre goals. Our architects will respond with practical next steps.
                </p>

                <div className="mt-4 border-t border-white/10 pt-6 space-y-3 text-sm text-white/75">
                  <p>
                    <strong className="text-white">Direct Email:</strong>{" "}
                    <a
                      href="mailto:contact@softobiz.com"
                      className="text-[#00FEA8] hover:underline"
                    >
                      contact@softobiz.com
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">Global Delivery Hubs:</strong>{" "}
                    Sydney · Los Angeles · Hyderabad · Mohali · Kochi
                  </p>
                  <p>
                    <strong className="text-white">Response Time:</strong> Within 1 business day
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/careers"
                      className="text-sm font-semibold text-[#BE7BFF] hover:text-[#00FEA8]"
                    >
                      Looking for roles? Explore careers →
                    </Link>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="bg-[#0F0F0F] border border-white/10 p-8 space-y-5"
              >
                <h2 className="text-2xl font-semibold text-white">
                  Send an Enquiry
                </h2>

                {successMsg && (
                  <div className="flex items-center gap-2 bg-[#00FEA8]/10 border border-[#00FEA8]/40 text-[#00FEA8] px-4 py-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                )}

                {errorMsg && (
                  <div className="bg-red-500/10 border border-red-500/40 text-red-300 px-4 py-3 text-sm">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Alex Morgan"
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="alex@company.com"
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Phone (Optional)
                    </label>
                    <input
                      type="text"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+61 400 000 000"
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Enterprise AI / Greenlight Inquiry"
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                    Project Details *
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your platform, timeline, and engineering goals..."
                    className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
                  />
                </div>

                <p className="text-xs text-white/55">
                  By submitting this form, you acknowledge our{" "}
                  <Link to="/privacy-policy" className="text-[#00FEA8] hover:underline">
                    Privacy Policy
                  </Link>
                  .
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="hp-btn hp-btn--primary w-full disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "Sending..." : "Submit Enquiry"}</span>
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* 2. Trusted By Logo Strip */}
        <ClientLogosSection eyebrow="TRUSTED BY" logos={clientLogos} />

        {/* 3. Where We Are Interactive Offices */}
        {offices.length > 0 && (
          <section id="offices" className="bg-[#101014] hp-section border-b border-white/10">
            <div className="hp-container space-y-8">
              <div className="space-y-3">
                <span className="hp-eyebrow">WHERE WE ARE</span>
                <h2 className="text-[30px] md:text-[38px] font-semibold text-white">
                  Global engineering &amp; advisory hubs.
                </h2>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {offices.map((off, idx) => (
                  <button
                    key={off.city}
                    type="button"
                    onClick={() => setSelectedOffice(idx)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] border transition-colors ${
                      selectedOffice === idx
                        ? "bg-[#AA00FF] border-[#AA00FF] text-white"
                        : "bg-[#080808] border-white/15 text-white/75 hover:border-[#00FEA8]"
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{off.city}</span>
                  </button>
                ))}
              </div>

              {offices[selectedOffice] && (
                <div className="bg-[#080808] border border-white/10 border-l-2 border-l-[#00FEA8] p-7 max-w-xl space-y-2">
                  <p className="font-mono text-xs font-bold text-[#00FEA8] uppercase">
                    OFFICE LOCATION
                  </p>
                  <h3 className="text-2xl font-semibold text-white">
                    {offices[selectedOffice].city}
                  </h3>
                  <p className="text-sm text-white/75">
                    {offices[selectedOffice].addressLine1}
                  </p>
                  <p className="text-sm text-white/75">
                    {offices[selectedOffice].addressLine2}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}
    </>
  );
};

export default ContactPage;
