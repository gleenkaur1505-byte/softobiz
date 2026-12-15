import { useState } from "react";
import { Pencil, Plus, Save, Trash2 } from "lucide-react";
import { createItem, deleteItem, updateItem } from "../../services/cmsService";
import ImageUploadField from "../ImageUploadField";

const emptyTestimonial = {
  name: "",
  designation: "",
  company: "",
  message: "",
  image: "",
  videoUrl: "",
  displayOrder: 0
};

const TestimonialsManager = ({
  sectionHeader,
  setSectionHeader,
  testimonials,
  onSaveHeader,
  onRefresh,
  onSuccess,
  onError
}) => {
  const [form, setForm] = useState(emptyTestimonial);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      onError("Client name and testimonial quote are required.");
      return;
    }

    try {
      setBusy(true);
      if (editingId) {
        await updateItem("/testimonials", editingId, form);
        onSuccess("Testimonial updated!");
      } else {
        await createItem("/testimonials", form);
        onSuccess("Testimonial added!");
      }
      setForm(emptyTestimonial);
      setEditingId(null);
      await onRefresh();
    } catch (err) {
      onError(err.response?.data?.message || "Failed to save testimonial.");
    } finally {
      setBusy(false);
    }
  };

  const handleEdit = (t) => {
    setEditingId(t._id);
    setForm({
      name: t.name || "",
      designation: t.designation || "",
      company: t.company || "",
      message: t.message || "",
      image: t.image || "",
      videoUrl: t.videoUrl || "",
      displayOrder: t.displayOrder || 0
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this testimonial?")) return;
    try {
      await deleteItem("/testimonials", id);
      onSuccess("Testimonial deleted.");
      await onRefresh();
    } catch (err) {
      onError("Failed to delete testimonial.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Testimonials</h2>
          <p className="text-xs text-white/60">
            Manage client quotes, images, and slider order
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={sectionHeader.heading || ""}
            onChange={(e) =>
              setSectionHeader({ ...sectionHeader, heading: e.target.value })
            }
            placeholder="Section Heading"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-xs text-white rounded"
          />
          <button
            type="button"
            onClick={() => onSaveHeader({ testimonialsSection: sectionHeader })}
            className="hp-btn hp-btn--secondary !min-h-[36px] !py-1.5 !px-3 text-xs"
          >
            <Save className="w-3.5 h-3.5" />
            Save Title
          </button>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-[#121218] border border-white/10 p-5 rounded space-y-4"
      >
        <h3 className="text-sm font-bold text-[#BE7BFF]">
          {editingId ? "Edit Testimonial" : "Add New Testimonial"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Client Name *"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={form.designation}
            onChange={(e) => setForm({ ...form, designation: e.target.value })}
            placeholder="Role / Designation"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Company"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>

        <textarea
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Testimonial Quote *"
          className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            value={form.videoUrl}
            onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
            placeholder="Optional Video Embed URL (for Watch modal)"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="number"
            value={form.displayOrder}
            onChange={(e) =>
              setForm({ ...form, displayOrder: Number(e.target.value) })
            }
            placeholder="Display Order"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>

        <ImageUploadField
          label="Client Portrait or Logo"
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
                ? "Update Testimonial"
                : "Add Testimonial"}
            </span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyTestimonial);
              }}
              className="text-xs text-white/60 hover:text-white"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {testimonials.map((t) => (
          <div
            key={t._id}
            className="bg-[#121218] border border-white/10 p-4 rounded flex items-start justify-between gap-4"
          >
            <div>
              <p className="text-xs font-bold text-[#00FEA8] uppercase">
                {t.company || "Client"}
              </p>
              <p className="text-sm text-white mt-1">“{t.message}”</p>
              <p className="text-xs text-white/60 mt-1">
                {t.name} {t.designation ? `— ${t.designation}` : ""}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(t)}
                className="p-2 bg-white/5 hover:bg-white/10 text-white rounded"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(t._id)}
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

export default TestimonialsManager;
