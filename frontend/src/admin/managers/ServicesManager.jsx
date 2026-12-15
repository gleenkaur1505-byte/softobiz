import { useState } from "react";
import { Pencil, Plus, Save, Trash2 } from "lucide-react";
import { createItem, deleteItem, updateItem } from "../../services/cmsService";
import ImageUploadField from "../ImageUploadField";

const emptyService = {
  title: "",
  slug: "",
  numberLabel: "01",
  shortDescription: "",
  description: "",
  icon: "Cpu",
  image: "",
  link: "/contact-us",
  displayOrder: 0
};

const ICON_OPTIONS = [
  "",
  "Cpu",
  "BarChart3",
  "Cloud",
  "Globe2",
  "Shield",
  "Sparkles",
  "Database",
  "Code2",
  "Layers",
  "Workflow"
];

const ServicesManager = ({
  sectionHeader,
  setSectionHeader,
  services,
  onSaveHeader,
  onRefresh,
  onSuccess,
  onError
}) => {
  const [form, setForm] = useState(emptyService);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.shortDescription.trim()) {
      onError("Service title and description are required.");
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
        await updateItem("/services", editingId, payload);
        onSuccess("Service updated!");
      } else {
        await createItem("/services", payload);
        onSuccess("Service added!");
      }
      setForm(emptyService);
      setEditingId(null);
      await onRefresh();
    } catch (err) {
      onError(err.response?.data?.message || "Failed to save service.");
    } finally {
      setBusy(false);
    }
  };

  const handleEdit = (s) => {
    setEditingId(s._id);
    setForm({
      title: s.title || "",
      slug: s.slug || "",
      numberLabel: s.numberLabel || "01",
      shortDescription: s.shortDescription || "",
      description: s.description || s.shortDescription || "",
      icon: s.icon || "",
      image: s.image || "",
      link: s.link || "/contact-us",
      displayOrder: s.displayOrder || 0
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this service card?")) return;
    try {
      await deleteItem("/services", id);
      onSuccess("Service deleted.");
      await onRefresh();
    } catch (err) {
      onError("Failed to delete service.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">What We Engineer</h2>
          <p className="text-xs text-white/60">
            Manage section header and engineering capability cards
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSaveHeader({ servicesSection: sectionHeader })}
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
        <textarea
          rows={2}
          value={sectionHeader.description || ""}
          onChange={(e) =>
            setSectionHeader({ ...sectionHeader, description: e.target.value })
          }
          placeholder="Description"
          className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
        />
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-[#121218] border border-white/10 p-5 rounded space-y-4"
      >
        <h3 className="text-sm font-bold text-[#BE7BFF]">
          {editingId ? "Edit Service Card" : "Add Service Card"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            value={form.numberLabel}
            onChange={(e) => setForm({ ...form, numberLabel: e.target.value })}
            placeholder="Number (e.g. 01)"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-[#BE7BFF] font-mono rounded"
          />
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Service Title *"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <select
            value={form.icon}
            onChange={(e) => setForm({ ...form, icon: e.target.value })}
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          >
            {ICON_OPTIONS.map((ic) => (
              <option key={ic || "none"} value={ic}>
                {ic ? `Icon: ${ic}` : "No Icon"}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={form.link}
            onChange={(e) => setForm({ ...form, link: e.target.value })}
            placeholder="Link URL"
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
          label="Service Card Image"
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
                ? "Update Service"
                : "Add Service"}
            </span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyService);
              }}
              className="text-xs text-white/60 hover:text-white"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {services.map((s) => (
          <div
            key={s._id}
            className="bg-[#121218] border border-white/10 p-4 rounded flex items-start justify-between gap-3"
          >
            <div>
              <span className="font-mono text-xs font-bold text-[#BE7BFF]">
                {s.numberLabel}
              </span>
              <h4 className="text-base font-semibold text-white">{s.title}</h4>
              <p className="text-xs text-white/65 mt-1">{s.shortDescription}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(s)}
                className="p-2 bg-white/5 hover:bg-white/10 text-white rounded"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(s._id)}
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

export default ServicesManager;
