import { Plus, Save, Trash2 } from "lucide-react";
import ImageUploadField from "../ImageUploadField";

export const ContactCtaManager = ({
  contactCta,
  setContactCta,
  onSave,
  saving,
  onError
}) => {
  const updateField = (field, val) => {
    setContactCta({ ...contactCta, [field]: val });
  };

  const handleSave = () => {
    if (!contactCta.heading?.trim()) {
      onError?.("Contact CTA heading is required.");
      return;
    }
    onSave({ contactCta });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Contact CTA Section</h2>
          <p className="text-xs text-white/60">
            Edit the bottom conversion banner heading, copy, and button
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="hp-btn hp-btn--primary !min-h-[40px] !py-2 !px-4"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Contact CTA"}</span>
        </button>
      </div>

      <div className="bg-[#121218] border border-white/10 p-6 rounded space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
            Heading
          </label>
          <input
            type="text"
            value={contactCta.heading || ""}
            onChange={(e) => updateField("heading", e.target.value)}
            className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
            Description
          </label>
          <textarea
            rows={3}
            value={contactCta.description || ""}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Button Text
            </label>
            <input
              type="text"
              value={contactCta.buttonText || ""}
              onChange={(e) => updateField("buttonText", e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Button Link
            </label>
            <input
              type="text"
              value={contactCta.buttonLink || ""}
              onChange={(e) => updateField("buttonLink", e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const FooterManager = ({
  footer,
  setFooter,
  onSave,
  saving,
  onError
}) => {
  const updateField = (field, val) => {
    setFooter({ ...footer, [field]: val });
  };

  // Offices
  const updateOffice = (idx, field, val) => {
    const offices = [...(footer.offices || [])];
    offices[idx] = { ...offices[idx], [field]: val };
    updateField("offices", offices);
  };

  const addOffice = () => {
    updateField("offices", [
      ...(footer.offices || []),
      { city: "New Office", addressLine1: "", addressLine2: "" }
    ]);
  };

  const removeOffice = (idx) => {
    if (!window.confirm("Remove this office address?")) return;
    updateField(
      "offices",
      (footer.offices || []).filter((_, i) => i !== idx)
    );
  };

  // Social Links
  const updateSocial = (idx, field, val) => {
    const socials = [...(footer.socialLinks || [])];
    socials[idx] = { ...socials[idx], [field]: val };
    updateField("socialLinks", socials);
  };

  const addSocial = () => {
    updateField("socialLinks", [
      ...(footer.socialLinks || []),
      { platform: "LinkedIn", url: "https://linkedin.com" }
    ]);
  };

  const removeSocial = (idx) => {
    updateField(
      "socialLinks",
      (footer.socialLinks || []).filter((_, i) => i !== idx)
    );
  };

  // Footer Columns
  const updateColHeading = (colIdx, val) => {
    const cols = [...(footer.columns || [])];
    cols[colIdx] = { ...cols[colIdx], heading: val };
    updateField("columns", cols);
  };

  const updateColLink = (colIdx, lIdx, field, val) => {
    const cols = [...(footer.columns || [])];
    const links = [...cols[colIdx].links];
    links[lIdx] = { ...links[lIdx], [field]: val };
    cols[colIdx] = { ...cols[colIdx], links };
    updateField("columns", cols);
  };

  const addColLink = (colIdx) => {
    const cols = [...(footer.columns || [])];
    cols[colIdx] = {
      ...cols[colIdx],
      links: [...(cols[colIdx].links || []), { label: "New Link", url: "/" }]
    };
    updateField("columns", cols);
  };

  const removeColLink = (colIdx, lIdx) => {
    const cols = [...(footer.columns || [])];
    cols[colIdx] = {
      ...cols[colIdx],
      links: cols[colIdx].links.filter((_, i) => i !== lIdx)
    };
    updateField("columns", cols);
  };

  const addColumn = () => {
    updateField("columns", [
      ...(footer.columns || []),
      { heading: "NEW COLUMN", links: [{ label: "New Link", url: "/" }] }
    ]);
  };

  const removeColumn = (colIdx) => {
    if (!window.confirm("Remove this footer navigation column?")) return;
    updateField(
      "columns",
      (footer.columns || []).filter((_, i) => i !== colIdx)
    );
  };

  // Legal Links
  const updateLegalLink = (idx, field, val) => {
    const links = [...(footer.legalLinks || [])];
    links[idx] = { ...links[idx], [field]: val };
    updateField("legalLinks", links);
  };

  const addLegalLink = () => {
    updateField("legalLinks", [
      ...(footer.legalLinks || []),
      { label: "New Policy", url: "#footer" }
    ]);
  };

  const removeLegalLink = (idx) => {
    updateField(
      "legalLinks",
      (footer.legalLinks || []).filter((_, i) => i !== idx)
    );
  };

  const handleSaveFooter = () => {
    if (!footer.tagline?.trim()) {
      onError?.("Footer description/tagline is required.");
      return;
    }
    onSave({ footer });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Footer Management</h2>
          <p className="text-xs text-white/60">
            Edit footer tagline, social links, navigation columns, offices, and
            copyright
          </p>
        </div>
        <button
          type="button"
          onClick={handleSaveFooter}
          disabled={saving}
          className="hp-btn hp-btn--primary !min-h-[40px] !py-2 !px-4"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Footer"}</span>
        </button>
      </div>

      {/* Brand & Tagline */}
      <div className="bg-[#121218] border border-white/10 p-5 rounded space-y-4">
        <ImageUploadField
          label="Footer Logo (optional)"
          value={footer.logoUrl}
          onChange={(val) => updateField("logoUrl", val)}
          onError={onError}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            value={footer.tagline || ""}
            onChange={(e) => updateField("tagline", e.target.value)}
            placeholder="Footer Tagline"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={footer.copyrightText || ""}
            onChange={(e) => updateField("copyrightText", e.target.value)}
            placeholder="Copyright Text"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={footer.ctaText || ""}
            onChange={(e) => updateField("ctaText", e.target.value)}
            placeholder="Footer CTA Button Text"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={footer.ctaLink || ""}
            onChange={(e) => updateField("ctaLink", e.target.value)}
            placeholder="Footer CTA Button Link"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>
      </div>

      {/* Social Links */}
      <div className="bg-[#121218] border border-white/10 p-5 rounded space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#BE7BFF]">Social Media Links</h3>
          <button
            type="button"
            onClick={addSocial}
            className="text-xs text-[#00FEA8] hover:underline inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Social Link
          </button>
        </div>

        {(footer.socialLinks || []).map((s, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              type="text"
              value={s.platform || ""}
              onChange={(e) => updateSocial(idx, "platform", e.target.value)}
              placeholder="Platform (LinkedIn, X, Facebook, Instagram)"
              className="w-44 bg-[#080808] border border-white/15 px-3 py-1.5 text-xs text-white rounded"
            />
            <input
              type="text"
              value={s.url || ""}
              onChange={(e) => updateSocial(idx, "url", e.target.value)}
              placeholder="URL"
              className="flex-1 bg-[#080808] border border-white/15 px-3 py-1.5 text-xs text-white rounded"
            />
            <button
              type="button"
              onClick={() => removeSocial(idx)}
              className="p-1.5 text-red-400 hover:text-red-300"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Footer Navigation Columns */}
      <div className="bg-[#121218] border border-white/10 p-5 rounded space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#BE7BFF]">
            Footer Navigation Columns
          </h3>
          <button
            type="button"
            onClick={addColumn}
            className="text-xs text-[#00FEA8] hover:underline inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Column
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(footer.columns || []).map((col, cIdx) => (
            <div
              key={cIdx}
              className="bg-[#080808] border border-white/10 p-3 rounded space-y-2"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={col.heading || ""}
                  onChange={(e) => updateColHeading(cIdx, e.target.value)}
                  className="flex-1 bg-[#14141C] border border-white/15 px-2.5 py-1.5 text-xs font-bold uppercase text-[#00FEA8] rounded"
                />
                <button
                  type="button"
                  onClick={() => removeColumn(cIdx)}
                  className="p-1.5 text-red-400 hover:text-red-300"
                  title="Remove column"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              {(col.links || []).map((l, lIdx) => (
                <div key={lIdx} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={l.label || ""}
                    onChange={(e) =>
                      updateColLink(cIdx, lIdx, "label", e.target.value)
                    }
                    className="flex-1 bg-[#121218] border border-white/10 px-2 py-1 text-xs text-white rounded"
                  />
                  <input
                    type="text"
                    value={l.url || ""}
                    onChange={(e) =>
                      updateColLink(cIdx, lIdx, "url", e.target.value)
                    }
                    className="w-24 bg-[#121218] border border-white/10 px-2 py-1 text-xs text-white/70 rounded"
                  />
                  <button
                    type="button"
                    onClick={() => removeColLink(cIdx, lIdx)}
                    className="text-red-400 text-xs px-1"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addColLink(cIdx)}
                className="text-[11px] text-white/60 hover:text-[#00FEA8]"
              >
                + Add link
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Offices */}
      <div className="bg-[#121218] border border-white/10 p-5 rounded space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#BE7BFF]">Office Addresses</h3>
          <button
            type="button"
            onClick={addOffice}
            className="text-xs text-[#00FEA8] hover:underline inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Office
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(footer.offices || []).map((off, idx) => (
            <div
              key={idx}
              className="bg-[#080808] border border-white/10 p-3 rounded space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={off.city || ""}
                  onChange={(e) => updateOffice(idx, "city", e.target.value)}
                  placeholder="City"
                  className="flex-1 bg-[#121218] border border-white/15 px-2.5 py-1.5 text-xs font-bold text-white rounded"
                />
                <button
                  type="button"
                  onClick={() => removeOffice(idx)}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <input
                type="text"
                value={off.addressLine1 || ""}
                onChange={(e) =>
                  updateOffice(idx, "addressLine1", e.target.value)
                }
                placeholder="Address Line 1"
                className="w-full bg-[#121218] border border-white/10 px-2.5 py-1.5 text-xs text-white rounded"
              />
              <input
                type="text"
                value={off.addressLine2 || ""}
                onChange={(e) =>
                  updateOffice(idx, "addressLine2", e.target.value)
                }
                placeholder="Address Line 2"
                className="w-full bg-[#121218] border border-white/10 px-2.5 py-1.5 text-xs text-white rounded"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Legal Links */}
      <div className="bg-[#121218] border border-white/10 p-5 rounded space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#BE7BFF]">Bottom Legal Links</h3>
          <button
            type="button"
            onClick={addLegalLink}
            className="text-xs text-[#00FEA8] hover:underline inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Legal Link
          </button>
        </div>

        {(footer.legalLinks || []).map((l, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              type="text"
              value={l.label || ""}
              onChange={(e) => updateLegalLink(idx, "label", e.target.value)}
              placeholder="Policy Label"
              className="flex-1 bg-[#080808] border border-white/15 px-3 py-1.5 text-xs text-white rounded"
            />
            <input
              type="text"
              value={l.url || ""}
              onChange={(e) => updateLegalLink(idx, "url", e.target.value)}
              placeholder="URL"
              className="w-44 bg-[#080808] border border-white/15 px-3 py-1.5 text-xs text-white/75 rounded"
            />
            <button
              type="button"
              onClick={() => removeLegalLink(idx)}
              className="p-1.5 text-red-400 hover:text-red-300"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
