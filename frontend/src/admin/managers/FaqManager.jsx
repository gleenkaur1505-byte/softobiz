import { useState } from "react";
import { Pencil, Plus, Save, Trash2 } from "lucide-react";
import { createItem, deleteItem, updateItem } from "../../services/cmsService";

const FaqManager = ({
  sectionHeader,
  setSectionHeader,
  faqs,
  onSaveHeader,
  onRefresh,
  onSuccess,
  onError
}) => {
  const [form, setForm] = useState({ question: "", answer: "", displayOrder: 0 });
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.question.trim() || !form.answer.trim()) {
      onError("Question and answer are required.");
      return;
    }

    try {
      setBusy(true);
      if (editingId) {
        await updateItem("/faqs", editingId, form);
        onSuccess("FAQ updated!");
      } else {
        await createItem("/faqs", form);
        onSuccess("FAQ added!");
      }
      setForm({ question: "", answer: "", displayOrder: faqs.length + 1 });
      setEditingId(null);
      await onRefresh();
    } catch (err) {
      onError(err.response?.data?.message || "Failed to save FAQ.");
    } finally {
      setBusy(false);
    }
  };

  const handleEdit = (f) => {
    setEditingId(f._id);
    setForm({
      question: f.question,
      answer: f.answer,
      displayOrder: f.displayOrder || 0
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this FAQ item?")) return;
    try {
      await deleteItem("/faqs", id);
      onSuccess("FAQ deleted.");
      await onRefresh();
    } catch (err) {
      onError("Failed to delete FAQ.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">FAQ Section</h2>
          <p className="text-xs text-white/60">
            Manage section intro and accordion questions & answers
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSaveHeader({ faqSection: sectionHeader })}
          className="hp-btn hp-btn--secondary !min-h-[38px] !py-1.5 !px-4 text-xs"
        >
          <Save className="w-3.5 h-3.5" />
          Save Section Header
        </button>
      </div>

      <div className="bg-[#121218] border border-white/10 p-5 rounded grid grid-cols-1 md:grid-cols-2 gap-3">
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
        <input
          type="text"
          value={sectionHeader.description || ""}
          onChange={(e) =>
            setSectionHeader({ ...sectionHeader, description: e.target.value })
          }
          placeholder="Description"
          className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
        />
        <input
          type="text"
          value={sectionHeader.linkText || ""}
          onChange={(e) =>
            setSectionHeader({ ...sectionHeader, linkText: e.target.value })
          }
          placeholder="Link Text"
          className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
        />
        <input
          type="text"
          value={sectionHeader.linkUrl || ""}
          onChange={(e) =>
            setSectionHeader({ ...sectionHeader, linkUrl: e.target.value })
          }
          placeholder="Link URL (e.g. /contact-us)"
          className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded md:col-span-2"
        />
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-[#121218] border border-white/10 p-5 rounded space-y-4"
      >
        <h3 className="text-sm font-bold text-[#BE7BFF]">
          {editingId ? "Edit FAQ" : "Add New FAQ"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_110px] gap-3">
          <input
            type="text"
            value={form.question}
            onChange={(e) => setForm({ ...form, question: e.target.value })}
            placeholder="Question *"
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

        <textarea
          rows={3}
          value={form.answer}
          onChange={(e) => setForm({ ...form, answer: e.target.value })}
          placeholder="Answer *"
          className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
        />

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={busy}
            className="hp-btn hp-btn--primary !min-h-[40px] !py-2 !px-4"
          >
            <Plus className="w-4 h-4" />
            <span>
              {busy ? "Saving..." : editingId ? "Update FAQ" : "Add FAQ"}
            </span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({ question: "", answer: "", displayOrder: 0 });
              }}
              className="text-xs text-white/60 hover:text-white"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {faqs.map((faq) => (
          <div
            key={faq._id}
            className="bg-[#121218] border border-white/10 p-4 rounded flex items-start justify-between gap-4"
          >
            <div>
              <h4 className="text-sm font-semibold text-white">
                {faq.question}
              </h4>
              <p className="text-xs text-white/65 mt-1">{faq.answer}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(faq)}
                className="p-2 bg-white/5 hover:bg-white/10 text-white rounded"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(faq._id)}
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

export default FaqManager;
