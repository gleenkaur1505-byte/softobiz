import { useState } from "react";
import { Pencil, Plus, Save, Trash2 } from "lucide-react";
import { createItem, deleteItem, updateItem } from "../../services/cmsService";
import ImageUploadField from "../ImageUploadField";

const emptyCase = {
  title: "",
  slug: "",
  clientName: "",
  categoryTag: "",
  metricValue: "",
  metricLabel: "",
  shortDescription: "",
  image: "",
  link: "/contact-us",
  displayOrder: 0,
  isPublished: true
};

const CaseStudiesManager = ({
  sectionHeader,
  setSectionHeader,
  caseStudies,
  onSaveHeader,
  onRefresh,
  onSuccess,
  onError
}) => {
  const [form, setForm] = useState(emptyCase);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.shortDescription.trim()) {
      onError("Case study title and description are required.");
      return;
    }

    const payload = {
      ...form,
      slug:
        form.slug?.trim() ||
        form.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") +
          "-" +
          Date.now().toString().slice(-4)
    };

    try {
      setBusy(true);
      if (editingId) {
        await updateItem("/case-studies", editingId, payload);
        onSuccess("Case study updated!");
      } else {
        await createItem("/case-studies", payload);
        onSuccess("Case study added!");
      }
      setForm(emptyCase);
      setEditingId(null);
      await onRefresh();
    } catch (err) {
      onError(err.response?.data?.message || "Failed to save case study.");
    } finally {
      setBusy(false);
    }
  };

  const handleEdit = (cs) => {
    setEditingId(cs._id);
    setForm({
      title: cs.title || "",
      slug: cs.slug || "",
      clientName: cs.clientName || "",
      categoryTag: cs.categoryTag || cs.industry || "",
      metricValue: cs.metricValue || "",
      metricLabel: cs.metricLabel || "",
      shortDescription: cs.shortDescription || "",
      image: cs.image || "",
      link: cs.link || "/contact-us",
      displayOrder: cs.displayOrder || 0,
      isPublished: cs.isPublished !== false
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this case study?")) return;
    try {
      await deleteItem("/case-studies", id);
      onSuccess("Case study deleted.");
      await onRefresh();
    } catch (err) {
      onError("Failed to delete case study.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Client Outcomes</h2>
          <p className="text-xs text-white/60">
            Manage section header, statistics, and case studies
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSaveHeader({ clientOutcomesSection: sectionHeader })}
          className="hp-btn hp-btn--secondary !min-h-[38px] !py-1.5 !px-4 text-xs"
        >
          <Save className="w-3.5 h-3.5" />
          Save Section Header
        </button>
      </div>

      {/* Section Header */}
      <div className="bg-[#121218] border border-white/10 p-5 rounded space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            value={sectionHeader.eyebrow || ""}
            onChange={(e) =>
              setSectionHeader({ ...sectionHeader, eyebrow: e.target.value })
            }
            placeholder="Eyebrow"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={sectionHeader.heading || ""}
            onChange={(e) =>
              setSectionHeader({ ...sectionHeader, heading: e.target.value })
            }
            placeholder="Heading"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>
        <textarea
          rows={2}
          value={sectionHeader.description || ""}
          onChange={(e) =>
            setSectionHeader({ ...sectionHeader, description: e.target.value })
          }
          placeholder="Description"
          className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            value={sectionHeader.buttonText || ""}
            onChange={(e) =>
              setSectionHeader({ ...sectionHeader, buttonText: e.target.value })
            }
            placeholder="Bottom CTA Text"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={sectionHeader.buttonLink || ""}
            onChange={(e) =>
              setSectionHeader({ ...sectionHeader, buttonLink: e.target.value })
            }
            placeholder="Bottom CTA Link"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>
      </div>

      {/* Case Study Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#121218] border border-white/10 p-5 rounded space-y-4"
      >
        <h3 className="text-sm font-bold text-[#BE7BFF]">
          {editingId ? "Edit Case Study" : "Add New Case Study"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            value={form.clientName}
            onChange={(e) => setForm({ ...form, clientName: e.target.value })}
            placeholder="Client Name (e.g. PICKLES)"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={form.categoryTag}
            onChange={(e) => setForm({ ...form, categoryTag: e.target.value })}
            placeholder="Category Tag (e.g. CLOUD & DATA)"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="number"
            value={form.displayOrder}
            onChange={(e) =>
              setForm({ ...form, displayOrder: Number(e.target.value) })
            }
            placeholder="Order"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            value={form.metricValue}
            onChange={(e) => setForm({ ...form, metricValue: e.target.value })}
            placeholder="Statistic Value (e.g. 300%)"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-[#00FEA8] rounded"
          />
          <input
            type="text"
            value={form.metricLabel}
            onChange={(e) => setForm({ ...form, metricLabel: e.target.value })}
            placeholder="Statistic Label (e.g. increase in conversions)"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Case Study Title *"
            className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={form.link}
            onChange={(e) => setForm({ ...form, link: e.target.value })}
            placeholder="Case Study Link (e.g. /contact-us)"
            className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>

        <textarea
          rows={3}
          value={form.shortDescription}
          onChange={(e) =>
            setForm({ ...form, shortDescription: e.target.value })
          }
          placeholder="Case Study Description *"
          className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
        />

        <ImageUploadField
          label="Case Study Image"
          value={form.image}
          onChange={(val) => setForm({ ...form, image: val })}
          onError={onError}
        />

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={busy}
            className="hp-btn hp-btn--primary !min-h-[40px] !py-2 !px-4"
          >
            <Plus className="w-4 h-4" />
            <span>
              {busy
                ? "Saving..."
                : editingId
                ? "Update Case Study"
                : "Add Case Study"}
            </span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyCase);
              }}
              className="text-xs text-white/60 hover:text-white"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      {/* List */}
      <div className="space-y-3">
        {caseStudies.map((cs) => (
          <div
            key={cs._id}
            className="bg-[#121218] border border-white/10 p-4 rounded flex items-start justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 text-xs text-[#00FEA8] font-bold">
                <span>{cs.clientName}</span>
                <span>·</span>
                <span>{cs.metricValue}</span>
              </div>
              <h4 className="text-base font-semibold text-white mt-1">
                {cs.title}
              </h4>
              <p className="text-xs text-white/65 mt-1 line-clamp-2">
                {cs.shortDescription}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(cs)}
                className="p-2 bg-white/5 hover:bg-white/10 text-white rounded"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(cs._id)}
                className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-300 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseStudiesManager;
