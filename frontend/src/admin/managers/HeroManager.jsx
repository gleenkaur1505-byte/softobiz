import { Save } from "lucide-react";
import ImageUploadField from "../ImageUploadField";

const HeroManager = ({ hero, setHero, onSave, saving, onError }) => {
  const updateField = (field, value) => {
    setHero({ ...hero, [field]: value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!hero.headingWhite?.trim()) {
      onError("Main hero heading is required.");
      return;
    }
    onSave({ hero });
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Hero Section</h2>
          <p className="text-xs text-white/60">
            Edit the main above-the-fold heading, description, buttons, and image
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="hp-btn hp-btn--primary !min-h-[40px] !py-2 !px-4"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Hero"}</span>
        </button>
      </div>

      <div className="bg-[#121218] border border-white/10 p-6 rounded space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
            Eyebrow Tag
          </label>
          <input
            type="text"
            value={hero.eyebrow || ""}
            onChange={(e) => updateField("eyebrow", e.target.value)}
            className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Main Heading (White Part) *
            </label>
            <input
              type="text"
              value={hero.headingWhite || ""}
              onChange={(e) => updateField("headingWhite", e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Main Heading (Mint Accent Part)
            </label>
            <input
              type="text"
              value={hero.headingAccent || ""}
              onChange={(e) => updateField("headingAccent", e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-[#00FEA8] rounded"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
            Hero Description
          </label>
          <textarea
            rows={3}
            value={hero.description || ""}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Primary Button Text
            </label>
            <input
              type="text"
              value={hero.primaryButtonText || ""}
              onChange={(e) => updateField("primaryButtonText", e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Primary Button Link
            </label>
            <input
              type="text"
              value={hero.primaryButtonLink || ""}
              onChange={(e) => updateField("primaryButtonLink", e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Secondary Button Text
            </label>
            <input
              type="text"
              value={hero.secondaryButtonText || ""}
              onChange={(e) =>
                updateField("secondaryButtonText", e.target.value)
              }
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-white/60 mb-1.5">
              Secondary Button Link
            </label>
            <input
              type="text"
              value={hero.secondaryButtonLink || ""}
              onChange={(e) =>
                updateField("secondaryButtonLink", e.target.value)
              }
              className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-sm text-white rounded"
            />
          </div>
        </div>

        <ImageUploadField
          label="Optional Hero Side Visual (leave empty for classic full-width hero)"
          value={hero.heroImage}
          onChange={(val) => updateField("heroImage", val)}
          onError={onError}
        />
      </div>
    </form>
  );
};

export default HeroManager;
