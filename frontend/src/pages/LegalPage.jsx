import { Link, useLocation } from "react-router-dom";
import PageShell from "../components/PageShell";

const LEGAL_DOCS = {
  "privacy-policy": {
    title: "Our privacy policy",
    updated: "13/11/2025",
    sections: [
      {
        heading: "Our Commitment to Privacy",
        body: "Softobiz Technologies respects your privacy and handles personal data transparently in accordance with applicable privacy frameworks across Australia, the United States, and India."
      },
      {
        heading: "Information We Collect",
        body: "We collect information you provide directly through enquiry, career application, or newsletter forms—such as your name, work email, phone number, company, and project summary."
      },
      {
        heading: "How We Use Your Information",
        body: "Submitted details are used solely to respond to your engineering, partnership, or career enquiries and to operate our services securely. We never sell personal data to third parties."
      },
      {
        heading: "Data Security and Retention",
        body: "We protect stored records with access controls, encrypted transport, and strict least-privilege governance, retaining enquiry records only as long as operationally required."
      },
      {
        heading: "Your Privacy Rights",
        body: "You may request access, correction, or deletion of your personal contact details anytime by contacting our team via the Contact Us page."
      }
    ]
  },
  "terms-of-use": {
    title: "Terms of use",
    updated: "13/11/2025",
    sections: [
      {
        heading: "Acceptance of Terms",
        body: "By accessing and using this website, you agree to comply with these Terms of Use and all applicable laws."
      },
      {
        heading: "Intellectual Property",
        body: "All trademarks, service marks, architectural diagrams, and published editorial content remain the property of Softobiz Technologies unless governed separately by a signed client agreement."
      },
      {
        heading: "Service Engagements",
        body: "Commercial delivery engagements, SLAs, and IP assignments are governed exclusively by executed Master Services Agreements (MSAs) and Statements of Work (SOWs)."
      }
    ]
  },
  "cookie-preferences": {
    title: "Cookie preferences",
    updated: "13/11/2025",
    sections: [
      {
        heading: "Essential Storage",
        body: "We use minimal browser storage strictly necessary for admin authentication sessions and interface preferences."
      },
      {
        heading: "Managing Preferences",
        body: "You may clear or block cookies and local storage directly through your browser settings at any time."
      }
    ]
  },
  "refund-policy": {
    title: "Refund policy",
    updated: "13/11/2025",
    sections: [
      {
        heading: "Contractual Billing Terms",
        body: "All project milestones, retainers, and packaged offers are governed by the billing, acceptance, and cancellation clauses of your signed SOW."
      }
    ]
  },
  "modern-slavery-policy": {
    title: "Modern slavery policy",
    updated: "13/11/2025",
    sections: [
      {
        heading: "Zero-Tolerance Commitment",
        body: "Softobiz Technologies maintains zero tolerance for forced labour, human trafficking, or unethical employment practices across our global offices and supplier relationships."
      },
      {
        heading: "Governance & Compliance",
        body: "All employment contracts, vendor agreements, and workplace standards are audited to uphold fair wages, safe working conditions, and freedom of association."
      }
    ]
  }
};

const LegalPage = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  const doc = LEGAL_DOCS[slug] || LEGAL_DOCS["privacy-policy"];

  return (
    <PageShell>
      <section className="bg-[#080808] border-b border-white/10 py-16 md:py-24">
        <div className="hp-container max-w-[860px] space-y-4">
          <nav className="flex items-center gap-2 text-[12.5px] text-white/55 mb-4">
            <Link to="/" className="hover:text-[#00FEA8]">Home</Link>
            <span className="text-white/30">/</span>
            <span className="text-white/85">{doc.title}</span>
          </nav>
          <span className="hp-eyebrow">LEGAL</span>
          <h1 className="text-[36px] md:text-[48px] font-semibold leading-[1.12] text-white">
            {doc.title}
          </h1>
          <p className="font-mono text-xs text-white/55">
            Last Updated {doc.updated}
          </p>
        </div>
      </section>

      <section className="bg-[#101014] py-16">
        <div className="hp-container max-w-[860px] space-y-10">
          {doc.sections.map((sec) => (
            <div key={sec.heading} className="space-y-3 border-b border-white/10 pb-8 last:border-b-0">
              <h2 className="text-2xl font-semibold text-white">{sec.heading}</h2>
              <p className="text-[16px] leading-[1.7] text-white/78">{sec.body}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
};

export default LegalPage;
