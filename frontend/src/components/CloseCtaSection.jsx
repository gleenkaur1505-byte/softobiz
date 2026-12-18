import { useState } from "react";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { navigateToLink } from "../utils/navigation";

// Shared bottom CTA band matching softobiz.com #close section
const CloseCtaSection = ({
  eyebrow = "NEXT STEPS",
  heading = "Start with a conversation.",
  description = "Bring us your software delivery, AI, data, or capability centre goals. We will help define a practical starting point.",
  primaryCta = { label: "Talk to an Expert", to: "/contact-us" },
  secondaryCta = null,
  showQuickForm = false
}) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErr("Please enter your name, work email, and brief summary.");
      return;
    }
    try {
      setSubmitting(true);
      await api.post("/enquiries", {
        name: form.name,
        email: form.email,
        subject: `Enquiry: ${heading}`,
        message: form.message
      });
      setDone(true);
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setErr(error.response?.data?.message || "Unable to send right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="close"
      className="bg-[#080808] border-t-4 border-[#AA00FF] hp-section"
    >
      <div className="hp-container">
        <div
          className={
            showQuickForm
              ? "grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-start"
              : "max-w-[900px]"
          }
        >
          <div className="flex flex-col gap-5 items-start">
            <span className="hp-eyebrow">{eyebrow}</span>
            <h2 className="text-[34px] md:text-[44px] lg:text-[52px] font-semibold leading-[1.12] text-white">
              {heading}
            </h2>
            <p className="max-w-[620px] text-[16.5px] lg:text-[18px] leading-[1.55] text-white/[0.78]">
              {description}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              {primaryCta && (
                <button
                  type="button"
                  onClick={() => navigateToLink(primaryCta.to, navigate)}
                  className="hp-btn hp-btn--primary"
                >
                  <span>{primaryCta.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              {secondaryCta && (
                <button
                  type="button"
                  onClick={() => navigateToLink(secondaryCta.to, navigate)}
                  className="hp-btn hp-btn--secondary"
                >
                  <span>{secondaryCta.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#BE7BFF]" />
                </button>
              )}
            </div>
          </div>

          {showQuickForm && (
            <form
              onSubmit={handleQuickSubmit}
              className="bg-[#14141A] border border-white/10 p-6 sm:p-7 space-y-4"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00FEA8]">
                START A CONVERSATION
              </p>
              <h3 className="text-xl font-semibold text-white">
                Send a quick project brief
              </h3>

              {done && (
                <div className="flex items-center gap-2 bg-[#00FEA8]/10 border border-[#00FEA8]/40 text-[#00FEA8] px-3 py-2.5 text-xs">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Received! Our engineering leads will respond shortly.</span>
                </div>
              )}

              {err && (
                <div className="bg-red-500/10 border border-red-500/40 text-red-300 px-3 py-2.5 text-xs">
                  {err}
                </div>
              )}

              <input
                type="text"
                placeholder="Your name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
              />
              <input
                type="email"
                placeholder="Work email *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
              />
              <textarea
                rows={3}
                placeholder="Briefly describe what you are looking to build or modernise *"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
              />

              <button
                type="submit"
                disabled={submitting}
                className="hp-btn hp-btn--primary w-full"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? "Sending..." : "Send Enquiry"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default CloseCtaSection;
