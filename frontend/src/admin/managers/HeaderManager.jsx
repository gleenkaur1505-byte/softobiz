import { Plus, Save, Trash2 } from "lucide-react";
import ImageUploadField from "../ImageUploadField";

const HeaderManager = ({ header, setHeader, onSave, saving, onError }) => {
  const updateField = (field, val) => {
    setHeader({ ...header, [field]: val });
  };

  const addNavItem = () => {
    const next = [
      ...(header.navItems || []),
      { label: "New Link", link: "/", hasDropdown: false, columns: [], bottomLinks: [] }
    ];
    updateField("navItems", next);
  };

  const updateNavItem = (idx, field, val) => {
    const updated = [...(header.navItems || [])];
    updated[idx] = { ...updated[idx], [field]: val };
    updateField("navItems", updated);
  };

  const removeNavItem = (idx) => {
    if (!window.confirm("Delete this navigation menu item?")) return;
    const updated = (header.navItems || []).filter((_, i) => i !== idx);
    updateField("navItems", updated);
  };

  const addDropdownColumn = (navIdx) => {
    const updated = [...(header.navItems || [])];
    const cols = updated[navIdx].columns || [];
    updated[navIdx] = {
      ...updated[navIdx],
      hasDropdown: true,
      columns: [...cols, { heading: "Category", items: [{ label: "Sub item", link: "/" }] }]
    };
    updateField("navItems", updated);
  };

  const updateColumnField = (navIdx, colIdx, field, val) => {
    const updated = [...(header.navItems || [])];
    const cols = [...updated[navIdx].columns];
    cols[colIdx] = { ...cols[colIdx], [field]: val };
    updated[navIdx] = { ...updated[navIdx], columns: cols };
    updateField("navItems", updated);
  };

  const removeDropdownColumn = (navIdx, colIdx) => {
    if (!window.confirm("Remove this dropdown column?")) return;
    const updated = [...(header.navItems || [])];
    updated[navIdx] = {
      ...updated[navIdx],
      columns: updated[navIdx].columns.filter((_, i) => i !== colIdx)
    };
    updateField("navItems", updated);
  };

  const handleSave = () => {
    const hasEmptyLabel = (header.navItems || []).some(
      (item) => !item.label?.trim()
    );
    if (hasEmptyLabel) {
      onError("All navigation menu items must have a label.");
      return;
    }
    onSave({ header });
  };

  const addDropdownLink = (navIdx, colIdx) => {
    const updated = [...(header.navItems || [])];
    const cols = [...updated[navIdx].columns];
    cols[colIdx] = {
      ...cols[colIdx],
      items: [...(cols[colIdx].items || []), { label: "New Item", link: "/" }]
    };
    updated[navIdx] = { ...updated[navIdx], columns: cols };
    updateField("navItems", updated);
  };

  const updateDropdownLink = (navIdx, colIdx, itemIdx, field, val) => {
    const updated = [...(header.navItems || [])];
    const cols = [...updated[navIdx].columns];
    const items = [...cols[colIdx].items];
    items[itemIdx] = { ...items[itemIdx], [field]: val };
    cols[colIdx] = { ...cols[colIdx], items };
    updated[navIdx] = { ...updated[navIdx], columns: cols };
    updateField("navItems", updated);
  };

  const removeDropdownLink = (navIdx, colIdx, itemIdx) => {
    const updated = [...(header.navItems || [])];
    const cols = [...updated[navIdx].columns];
    cols[colIdx] = {
      ...cols[colIdx],
      items: cols[colIdx].items.filter((_, i) => i !== itemIdx)
    };
    updated[navIdx] = { ...updated[navIdx], columns: cols };
    updateField("navItems", updated);
  };

  const addBottomLink = (navIdx) => {
    const updated = [...(header.navItems || [])];
    updated[navIdx] = {
      ...updated[navIdx],
      bottomLinks: [
        ...(updated[navIdx].bottomLinks || []),
        { label: "Explore more", link: "/" }
      ]
    };
    updateField("navItems", updated);
  };

  const updateBottomLink = (navIdx, bIdx, field, val) => {
    const updated = [...(header.navItems || [])];
    const links = [...(updated[navIdx].bottomLinks || [])];
    links[bIdx] = { ...links[bIdx], [field]: val };
    updated[navIdx] = { ...updated[navIdx], bottomLinks: links };
    updateField("navItems", updated);
  };

  const removeBottomLink = (navIdx, bIdx) => {
    const updated = [...(header.navItems || [])];
    updated[navIdx] = {
      ...updated[navIdx],
      bottomLinks: (updated[navIdx].bottomLinks || []).filter((_, i) => i !== bIdx)
    };
    updateField("navItems", updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Header & Navigation</h2>
          <p className="text-xs text-white/60">
            Manage navbar logo, top links, dropdown menus, and CTA button
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="hp-btn hp-btn--primary !min-h-[40px] !py-2 !px-4"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Header"}</span>
        </button>
      </div>

      <div className="bg-[#121218] border border-white/10 p-5 rounded space-y-4">
        <ImageUploadField
          label="Navbar Logo Image (leave empty for default Softobiz mark)"
          value={header.logoUrl}
          onChange={(val) => updateField("logoUrl", val)}
          onError={onError}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Logo Fallback Text
            </label>
            <input
              type="text"
              value={header.logoText || ""}
              onChange={(e) => updateField("logoText", e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Right CTA Text
            </label>
            <input
              type="text"
              value={header.ctaText || ""}
              onChange={(e) => updateField("ctaText", e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Right CTA Link
            </label>
            <input
              type="text"
              value={header.ctaLink || ""}
              onChange={(e) => updateField("ctaLink", e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white/80">
            Navigation Items & Dropdowns
          </h3>
          <button
            type="button"
            onClick={addNavItem}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/15 text-xs font-semibold rounded"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Menu Item
          </button>
        </div>

        {(header.navItems || []).map((item, idx) => (
          <div
            key={idx}
            className="bg-[#121218] border border-white/10 p-4 rounded space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto_auto] gap-3 items-end">
              <div>
                <label className="block text-[11px] uppercase text-white/50 mb-1">
                  Menu Label
                </label>
                <input
                  type="text"
                  value={item.label || ""}
                  onChange={(e) => updateNavItem(idx, "label", e.target.value)}
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase text-white/50 mb-1">
                  Link URL / Anchor
                </label>
                <input
                  type="text"
                  value={item.link || ""}
                  onChange={(e) => updateNavItem(idx, "link", e.target.value)}
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-white/80 pb-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!item.hasDropdown}
                  onChange={(e) =>
                    updateNavItem(idx, "hasDropdown", e.target.checked)
                  }
                />
                Has Dropdown
              </label>
              <button
                type="button"
                onClick={() => removeNavItem(idx)}
                className="p-2 bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {item.hasDropdown && (
              <div className="pl-4 border-l-2 border-[#AA00FF]/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#BE7BFF]">
                    Dropdown Columns
                  </span>
                  <button
                    type="button"
                    onClick={() => addDropdownColumn(idx)}
                    className="text-xs text-[#00FEA8] hover:underline"
                  >
                    + Add Dropdown Column
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(item.columns || []).map((col, cIdx) => (
                    <div
                      key={cIdx}
                      className="bg-[#0A0A0E] border border-white/10 p-3 rounded space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={col.heading || ""}
                          onChange={(e) =>
                            updateColumnField(idx, cIdx, "heading", e.target.value)
                          }
                          placeholder="Column Heading"
                          className="flex-1 bg-[#14141C] border border-white/15 px-2.5 py-1.5 text-xs font-bold text-[#BE7BFF] rounded"
                        />
                        <input
                          type="text"
                          value={col.link || ""}
                          onChange={(e) =>
                            updateColumnField(idx, cIdx, "link", e.target.value)
                          }
                          placeholder="Column URL"
                          className="w-36 bg-[#14141C] border border-white/15 px-2.5 py-1.5 text-xs text-white/75 rounded"
                        />
                        <button
                          type="button"
                          onClick={() => removeDropdownColumn(idx, cIdx)}
                          className="text-red-400 hover:text-red-300 text-xs"
                        >
                          Remove
                        </button>
                      </div>
                      <input
                        type="text"
                        value={col.subtitle || ""}
                        onChange={(e) =>
                          updateColumnField(idx, cIdx, "subtitle", e.target.value)
                        }
                        placeholder="Column Subtitle (optional)"
                        className="w-full bg-[#080808] border border-white/10 px-2.5 py-1 text-[11px] text-white/65 rounded"
                      />

                      {(col.items || []).map((sub, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={sub.label || ""}
                            onChange={(e) =>
                              updateDropdownLink(
                                idx,
                                cIdx,
                                sIdx,
                                "label",
                                e.target.value
                              )
                            }
                            placeholder="Label"
                            className="flex-1 bg-[#080808] border border-white/10 px-2 py-1 text-xs text-white rounded"
                          />
                          <input
                            type="text"
                            value={sub.link || ""}
                            onChange={(e) =>
                              updateDropdownLink(
                                idx,
                                cIdx,
                                sIdx,
                                "link",
                                e.target.value
                              )
                            }
                            placeholder="URL"
                            className="w-28 bg-[#080808] border border-white/10 px-2 py-1 text-xs text-white/75 rounded"
                          />
                          <button
                            type="button"
                            onClick={() => removeDropdownLink(idx, cIdx, sIdx)}
                            className="text-red-400 text-xs px-1"
                          >
                            ×
                          </button>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => addDropdownLink(idx, cIdx)}
                        className="text-[11px] text-white/60 hover:text-[#00FEA8]"
                      >
                        + Add dropdown link
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white/75">
                      Dropdown Footer Links
                    </span>
                    <button
                      type="button"
                      onClick={() => addBottomLink(idx)}
                      className="text-xs text-[#00FEA8] hover:underline"
                    >
                      + Add Footer Link
                    </button>
                  </div>

                  {(item.bottomLinks || []).map((bLink, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={bLink.label || ""}
                        onChange={(e) =>
                          updateBottomLink(idx, bIdx, "label", e.target.value)
                        }
                        placeholder="Footer Link Label"
                        className="flex-1 bg-[#080808] border border-white/10 px-2.5 py-1.5 text-xs text-white rounded"
                      />
                      <input
                        type="text"
                        value={bLink.link || ""}
                        onChange={(e) =>
                          updateBottomLink(idx, bIdx, "link", e.target.value)
                        }
                        placeholder="URL"
                        className="w-36 bg-[#080808] border border-white/10 px-2.5 py-1.5 text-xs text-white/75 rounded"
                      />
                      <button
                        type="button"
                        onClick={() => removeBottomLink(idx, bIdx)}
                        className="text-red-400 text-xs px-1.5"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeaderManager;
