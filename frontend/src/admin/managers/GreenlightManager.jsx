import { Plus, Save, Trash2 } from "lucide-react";
import ImageUploadField from "../ImageUploadField";

const GreenlightManager = ({
  greenlight,
  setGreenlight,
  onSave,
  saving,
  onError
}) => {
  const updateField = (field, value) => {
    setGreenlight({ ...greenlight, [field]: value });
  };

  const updateCard = (idx, field, value) => {
    const updated = [...(greenlight.cards || [])];
    updated[idx] = { ...updated[idx], [field]: value };
    updateField("cards", updated);
  };

  const addCard = () => {
    const updated = [
      ...(greenlight.cards || []),
      {
        eyebrow: "NEW PILLAR",
        title: "New Capability",
        description: "Describe this Greenlight capability.",
        buttonText: "Learn more",
        link: "/contact-us",
        image: ""
      }
    ];
    updateField("cards", updated);
  };

  const removeCard = (idx) => {
    if (!window.confirm("Remove this Greenlight card?")) return;
    updateField(
      "cards",
      (greenlight.cards || []).filter((_, i) => i !== idx)
    );
  };

  const updateScorecard = (field, value) => {
    updateField("scorecard", { ...(greenlight.scorecard || {}), [field]: value });
  };

  const handleSave = () => {
    if (!greenlight.heading?.trim()) {
      onError("Greenlight section heading is required.");
      return;
    }
    onSave({ greenlight });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Greenlight Section</h2>
          <p className="text-xs text-white/60">
            Edit Greenlight intro, cards, images, and Readiness Scorecard banner
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="hp-btn hp-btn--primary !min-h-[40px] !py-2 !px-4"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Greenlight"}</span>
        </button>
      </div>

      <div className="bg-[#121218] border border-white/10 p-5 rounded space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Eyebrow
            </label>
            <input
              type="text"
              value={greenlight.eyebrow || ""}
              onChange={(e) => updateField("eyebrow", e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Heading
            </label>
            <input
              type="text"
              value={greenlight.heading || ""}
              onChange={(e) => updateField("heading", e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Heading Teal Accent (optional)
            </label>
            <input
              type="text"
              value={greenlight.headingAccent || ""}
              onChange={(e) => updateField("headingAccent", e.target.value)}
              placeholder="e.g. Human greenlight."
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-[#00FEA8] rounded"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
            Description
          </label>
          <textarea
            rows={2}
            value={greenlight.description || ""}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>

        <ImageUploadField
          label="Section Background Image"
          value={greenlight.backgroundImage}
          onChange={(val) => updateField("backgroundImage", val)}
          onError={onError}
        />
      </div>

      {/* Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase text-white/80">
            Greenlight Cards
          </h3>
          <button
            type="button"
            onClick={addCard}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/15 text-xs font-semibold rounded"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Card
          </button>
        </div>

        {(greenlight.cards || []).map((card, idx) => (
          <div
            key={idx}
            className="bg-[#121218] border border-white/10 p-5 rounded space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#00FEA8]">
                Card #{idx + 1}
              </span>
              <button
                type="button"
                onClick={() => removeCard(idx)}
                className="text-red-400 hover:text-red-300 text-xs inline-flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Remove
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase text-white/50 mb-1">
                  Card Eyebrow
                </label>
                <input
                  type="text"
                  value={card.eyebrow || ""}
                  onChange={(e) => updateCard(idx, "eyebrow", e.target.value)}
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-white/50 mb-1">
                  Card Title
                </label>
                <input
                  type="text"
                  value={card.title || ""}
                  onChange={(e) => updateCard(idx, "title", e.target.value)}
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase text-white/50 mb-1">
                Card Description
              </label>
              <textarea
                rows={2}
                value={card.description || ""}
                onChange={(e) =>
                  updateCard(idx, "description", e.target.value)
                }
                className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase text-white/50 mb-1">
                  Button Text
                </label>
                <input
                  type="text"
                  value={card.buttonText || ""}
                  onChange={(e) =>
                    updateCard(idx, "buttonText", e.target.value)
                  }
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-white/50 mb-1">
                  Button Link
                </label>
                <input
                  type="text"
                  value={card.link || ""}
                  onChange={(e) => updateCard(idx, "link", e.target.value)}
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
                />
              </div>
            </div>

            <ImageUploadField
              label="Card Cover Image"
              value={card.image}
              onChange={(val) => updateCard(idx, "image", val)}
              onError={onError}
            />
          </div>
        ))}
      </div>

      {/* Scorecard Banner */}
      <div className="bg-[#121218] border border-white/10 p-5 rounded space-y-4">
        <h3 className="text-sm font-bold text-[#BE7BFF]">
          Readiness Scorecard Banner
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            value={greenlight.scorecard?.kicker || ""}
            onChange={(e) => updateScorecard("kicker", e.target.value)}
            placeholder="Kicker"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={greenlight.scorecard?.title || ""}
            onChange={(e) => updateScorecard("title", e.target.value)}
            placeholder="Title"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>
        <textarea
          rows={2}
          value={greenlight.scorecard?.description || ""}
          onChange={(e) => updateScorecard("description", e.target.value)}
          placeholder="Description"
          className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            value={greenlight.scorecard?.linkText || ""}
            onChange={(e) => updateScorecard("linkText", e.target.value)}
            placeholder="Link text"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
          <input
            type="text"
            value={greenlight.scorecard?.linkUrl || ""}
            onChange={(e) => updateScorecard("linkUrl", e.target.value)}
            placeholder="Link URL"
            className="bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>
      </div>
    </div>
  );
};

export default GreenlightManager;
