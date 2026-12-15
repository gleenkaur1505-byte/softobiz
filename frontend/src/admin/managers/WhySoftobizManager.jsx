import { Plus, Save, Trash2 } from "lucide-react";

const WhySoftobizManager = ({
  whySoftobiz,
  setWhySoftobiz,
  onSave,
  saving,
  onError
}) => {
  const updateField = (field, val) => {
    setWhySoftobiz({ ...whySoftobiz, [field]: val });
  };

  const updateBlock = (idx, field, val) => {
    const blocks = [...(whySoftobiz.blocks || [])];
    blocks[idx] = { ...blocks[idx], [field]: val };
    updateField("blocks", blocks);
  };

  const addBlock = () => {
    const nextNum = String((whySoftobiz.blocks?.length || 0) + 1).padStart(
      2,
      "0"
    );
    updateField("blocks", [
      ...(whySoftobiz.blocks || []),
      {
        number: nextNum,
        title: "New Pillar",
        description: "Describe this engineering advantage.",
        linkText: "Learn more",
        linkUrl: "/contact-us"
      }
    ]);
  };

  const removeBlock = (idx) => {
    if (!window.confirm("Remove this numbered block?")) return;
    updateField(
      "blocks",
      (whySoftobiz.blocks || []).filter((_, i) => i !== idx)
    );
  };

  const handleSave = () => {
    if (!whySoftobiz.heading?.trim()) {
      onError?.("Why Softobiz heading is required.");
      return;
    }
    onSave({ whySoftobiz });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Why Softobiz</h2>
          <p className="text-xs text-white/60">
            Edit section headings and numbered engineering value blocks
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="hp-btn hp-btn--primary !min-h-[40px] !py-2 !px-4"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Why Softobiz"}</span>
        </button>
      </div>

      <div className="bg-[#121218] border border-white/10 p-5 rounded space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            value={whySoftobiz.eyebrow || ""}
            onChange={(e) => updateField("eyebrow", e.target.value)}
            placeholder="Eyebrow"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={whySoftobiz.heading || ""}
            onChange={(e) => updateField("heading", e.target.value)}
            placeholder="Heading"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>
        <textarea
          rows={2}
          value={whySoftobiz.description || ""}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Description"
          className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase text-white/80">
            Numbered Content Blocks
          </h3>
          <button
            type="button"
            onClick={addBlock}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/15 text-xs font-semibold rounded"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Block
          </button>
        </div>

        {(whySoftobiz.blocks || []).map((block, idx) => (
          <div
            key={idx}
            className="bg-[#121218] border border-white/10 p-4 rounded space-y-3"
          >
            <div className="grid grid-cols-1 md:grid-cols-[90px_1fr_auto] gap-3 items-center">
              <input
                type="text"
                value={block.number || ""}
                onChange={(e) => updateBlock(idx, "number", e.target.value)}
                placeholder="01"
                className="bg-[#080808] border border-white/15 px-3 py-2 text-sm font-mono text-[#00FEA8] rounded"
              />
              <input
                type="text"
                value={block.title || ""}
                onChange={(e) => updateBlock(idx, "title", e.target.value)}
                placeholder="Block Title"
                className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
              />
              <button
                type="button"
                onClick={() => removeBlock(idx)}
                className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-300 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <textarea
              rows={2}
              value={block.description || ""}
              onChange={(e) => updateBlock(idx, "description", e.target.value)}
              placeholder="Block Description"
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={block.linkText || ""}
                onChange={(e) => updateBlock(idx, "linkText", e.target.value)}
                placeholder="Link Text"
                className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
              />
              <input
                type="text"
                value={block.linkUrl || ""}
                onChange={(e) => updateBlock(idx, "linkUrl", e.target.value)}
                placeholder="Link URL"
                className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhySoftobizManager;
