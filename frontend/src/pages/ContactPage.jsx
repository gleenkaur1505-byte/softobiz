import { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import FooterSection from "../sections/FooterSection";

const ContactPage = () => {
  const [homepage, setHomepage] = useState(null);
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

  useEffect(() => {
    api
      .get("/homepage")
      .then((res) => setHomepage(res.data.data))
      .catch(() => {});
  }, []);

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
    <div className="min-h-screen bg-[#080808] text-white flex flex-col">
      <Navbar header={homepage?.header} />

      <main className="flex-1 hp-section">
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
              <span className="hp-eyebrow">TALK TO OUR ENGINEERS</span>
              <h1 className="text-[36px] lg:text-[52px] font-semibold leading-[1.15]">
                Start with your first{" "}
                <span className="text-[#00FEA8]">Greenlight</span> use case.
              </h1>
              <p className="text-[17px] leading-[1.6] text-white/75">
                Share your software delivery, enterprise AI, or Global Capability
                Centre goals. Our architects will respond with practical next
                steps.
              </p>

              <div className="mt-4 border-t border-white/10 pt-6 space-y-4 text-sm text-white/75">
                <p>
                  <strong className="text-white">Global Delivery Hubs:</strong>{" "}
                  Sydney · Los Angeles · Mohali · Hyderabad · Kochi
                </p>
                <p>
                  <strong className="text-white">Response Time:</strong> Within 1
                  business day
                </p>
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
      </main>

      {homepage?.footer && <FooterSection footer={homepage.footer} />}
    </div>
  );
};

export default ContactPage;
