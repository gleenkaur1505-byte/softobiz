import { useState } from "react";
import { Upload, X } from "lucide-react";
import { uploadImageFile } from "../services/cmsService";
import { getAssetUrl } from "../services/api";

const ImageUploadField = ({ label, value, onChange, onError }) => {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const res = await uploadImageFile(file);
      onChange(res.url);
    } catch (err) {
      if (onError) {
        onError(err.response?.data?.message || "Image upload failed");
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
        {label}
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#1B1B24] border border-white/15 hover:border-[#AA00FF] text-xs font-semibold text-white cursor-pointer rounded">
          <Upload className="w-3.5 h-3.5 text-[#BE7BFF]" />
          <span>{uploading ? "Uploading..." : "Upload Image"}</span>
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.svg"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/... or https://..."
          className="flex-1 min-w-[200px] bg-[#0B0B10] border border-white/15 px-3 py-2 text-xs text-white rounded focus:outline-none focus:border-[#AA00FF]"
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="p-2 bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 rounded"
            title="Clear image"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {value && (
        <div className="mt-2 inline-block border border-white/10 bg-[#080808] p-1.5 rounded">
          <img
            src={getAssetUrl(value)}
            alt="Preview"
            className="h-20 w-auto max-w-[220px] object-contain"
          />
        </div>
      )}
    </div>
  );
};

export default ImageUploadField;
