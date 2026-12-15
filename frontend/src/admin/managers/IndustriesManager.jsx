import { useState } from "react";
import { Pencil, Plus, Save, Trash2 } from "lucide-react";
import { createItem, deleteItem, updateItem } from "../../services/cmsService";
import ImageUploadField from "../ImageUploadField";

const emptyIndustry = {
  title: "",
  slug: "",
  numberLabel: "01",
  shortDescription: "",
  description: "",
  image: "",
  link: "/contact-us",
  displayOrder: 0
};

const IndustriesManager = ({
  sectionHeader,
  setSectionHeader,
  industries,
  onSaveHeader,
  onRefresh,
  onSuccess,
  onError
}) => {
  const [form, setForm] = useState(emptyIndustry);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.shortDescription.trim()) {
      onError("Industry title and description are required.");
      return;
    }

    const payload = {
      ...form,
      description: form.description || form.shortDescription,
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
        await updateItem("/industries", editingId, payload);
        onSuccess("Industry updated!");
      } else {
        await createItem("/industries", payload);
        onSuccess("Industry added!");
      }
      setForm(emptyIndustry);
      setEditingId(null);
      await onRefresh();
    } catch (err) {
      onError(err.response?.data?.message || "Failed to save industry.");
    } finally {
      setBusy(false);
    }
  };

  const handleEdit = (ind) => {
    setEditingId(ind._id);
    setForm({
      title: ind.title || "",
      slug: ind.slug || "",
      numberLabel: ind.numberLabel || "01",
      shortDescription: ind.shortDescription || "",
      description: ind.description || ind.shortDescription || "",
      image: ind.image || "",
      link: ind.link || "/contact-us",
      displayOrder: ind.displayOrder || 0
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this industry?")) return;
    try {
      await deleteItem("/industries", id);
      onSuccess("Industry deleted.");
      await onRefresh();
    } catch (err) {
      onError("Failed to delete industry.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Industries We Serve</h2>
          <p className="text-xs text-white/60">
            Manage section header, hub strip, and industry panels
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSaveHeader({ industriesSection: sectionHeader })}
          className="hp-btn hp-btn--secondary !min-h-[38px] !py-1.5 !px-4 text-xs"
        >
          <Save className="w-3.5 h-3.5" />
          Save Section Header
        </button>
      </div>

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
        <input
          type="text"
          value={sectionHeader.description || ""}
          onChange={(e) =>
            setSectionHeader({ ...sectionHeader, description: e.target.value })
          }
          placeholder="Description"
          className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
        />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2 border-t border-white/10">
          <input
            type="text"
            value={sectionHeader.hubKicker || ""}
            onChange={(e) =>
              setSectionHeader({ ...sectionHeader, hubKicker: e.target.value })
            }
            placeholder="Bottom Hub Kicker"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-xs text-white rounded"
          />
          <input
            type="text"
            value={sectionHeader.hubText || ""}
            onChange={(e) =>
              setSectionHeader({ ...sectionHeader, hubText: e.target.value })
            }
            placeholder="Bottom Hub Text"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-xs text-white rounded"
          />
          <input
            type="text"
            value={sectionHeader.hubLinkText || ""}
            onChange={(e) =>
              setSectionHeader({ ...sectionHeader, hubLinkText: e.target.value })
            }
            placeholder="Bottom Hub Link Text"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-xs text-white rounded"
          />
          <input
            type="text"
            value={sectionHeader.hubLinkUrl || ""}
            onChange={(e) =>
              setSectionHeader({ ...sectionHeader, hubLinkUrl: e.target.value })
            }
            placeholder="Bottom Hub Link URL"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-xs text-white rounded"
          />
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-[#121218] border border-white/10 p-5 rounded space-y-4"
      >
        <h3 className="text-sm font-bold text-[#BE7BFF]">
          {editingId ? "Edit Industry" : "Add Industry"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            value={form.numberLabel}
            onChange={(e) => setForm({ ...form, numberLabel: e.target.value })}
            placeholder="Number (e.g. 01)"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-[#00FEA8] font-mono rounded"
          />
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Industry Name *"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={form.link}
            onChange={(e) => setForm({ ...form, link: e.target.value })}
            placeholder="Explore Link"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>

        <textarea
          rows={2}
          value={form.shortDescription}
          onChange={(e) =>
            setForm({ ...form, shortDescription: e.target.value })
          }
          placeholder="Short Description *"
          className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
        />

        <ImageUploadField
          label="Industry Background Image"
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
                ? "Update Industry"
                : "Add Industry"}
            </span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyIndustry);
              }}
              className="text-xs text-white/60 hover:text-white"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {industries.map((ind) => (
          <div
            key={ind._id}
            className="bg-[#121218] border border-white/10 p-4 rounded flex items-start justify-between gap-3"
          >
            <div>
              <span className="font-mono text-xs font-bold text-[#00FEA8]">
                {ind.numberLabel}
              </span>
              <h4 className="text-base font-semibold text-white">{ind.title}</h4>
              <p className="text-xs text-white/65 mt-1">
                {ind.shortDescription}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(ind)}
                className="p-2 bg-white/5 hover:bg-white/10 text-white rounded"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(ind._id)}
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

export default IndustriesManager;
