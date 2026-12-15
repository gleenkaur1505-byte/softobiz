import { useState } from "react";
import { Pencil, Plus, Save, Trash2 } from "lucide-react";
import { createItem, deleteItem, updateItem } from "../../services/cmsService";
import { getAssetUrl } from "../../services/api";
import ImageUploadField from "../ImageUploadField";

const ClientLogosManager = ({
  trustedBy,
  setTrustedBy,
  logos,
  onSaveHeader,
  onRefresh,
  onSuccess,
  onError
}) => {
  const [form, setForm] = useState({ name: "", logoUrl: "", displayOrder: 0 });
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      onError("Client name is required.");
      return;
    }

    try {
      setBusy(true);
      if (editingId) {
        await updateItem("/client-logos", editingId, form);
        onSuccess("Client logo updated!");
      } else {
        await createItem("/client-logos", form);
        onSuccess("Client logo added!");
      }
      setForm({ name: "", logoUrl: "", displayOrder: logos.length + 1 });
      setEditingId(null);
      await onRefresh();
    } catch (err) {
      onError(err.response?.data?.message || "Failed to save client logo.");
    } finally {
      setBusy(false);
    }
  };

  const handleEdit = (logo) => {
    setEditingId(logo._id);
    setForm({
      name: logo.name,
      logoUrl: logo.logoUrl || "",
      displayOrder: logo.displayOrder || 0
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this client logo?")) return;
    try {
      await deleteItem("/client-logos", id);
      onSuccess("Client logo deleted.");
      await onRefresh();
    } catch (err) {
      onError("Failed to delete client logo.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Client Logos</h2>
          <p className="text-xs text-white/60">
            Manage the Trusted By marquee logos and label
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={trustedBy?.eyebrow || ""}
            onChange={(e) =>
              setTrustedBy({ ...trustedBy, eyebrow: e.target.value })
            }
            className="bg-[#080808] border border-white/15 px-3 py-2 text-xs text-white rounded"
            placeholder="TRUSTED BY"
          />
          <button
            type="button"
            onClick={() => onSaveHeader({ trustedBy })}
            className="hp-btn hp-btn--secondary !min-h-[36px] !py-1.5 !px-3 text-xs"
          >
            <Save className="w-3.5 h-3.5" />
            Save Label
          </button>
        </div>
      </div>

      {/* Add / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#121218] border border-white/10 p-5 rounded space-y-4"
      >
        <h3 className="text-sm font-bold text-[#BE7BFF]">
          {editingId ? "Edit Client Logo" : "Add New Client Logo"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Client Name *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Blackwoods"
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Display Order
            </label>
            <input
              type="number"
              value={form.displayOrder}
              onChange={(e) =>
                setForm({ ...form, displayOrder: Number(e.target.value) })
              }
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
        </div>

        <ImageUploadField
          label="Logo Image (optional — falls back to crisp wordmark if empty)"
          value={form.logoUrl}
          onChange={(val) => setForm({ ...form, logoUrl: val })}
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
                ? "Update Logo"
                : "Add Client Logo"}
            </span>
          </button>

          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({ name: "", logoUrl: "", displayOrder: 0 });
              }}
              className="text-xs text-white/60 hover:text-white"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      {/* Logos Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {logos.map((logo) => (
          <div
            key={logo._id}
            className="bg-[#121218] border border-white/10 p-3.5 rounded flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              {logo.logoUrl ? (
                <img
                  src={getAssetUrl(logo.logoUrl)}
                  alt={logo.name}
                  className="h-7 w-12 object-contain bg-black/40 p-1 rounded"
                />
              ) : (
                <span className="text-xs font-mono text-[#00FEA8] bg-white/5 px-2 py-1 rounded">
                  #{logo.displayOrder}
                </span>
              )}
              <span className="text-sm font-medium text-white truncate">
                {logo.name}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(logo)}
                className="p-1.5 text-white/70 hover:text-[#00FEA8]"
                title="Edit"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(logo._id)}
                className="p-1.5 text-red-400 hover:text-red-300"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientLogosManager;
