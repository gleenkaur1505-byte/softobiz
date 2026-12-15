import { getAssetUrl } from "../services/api";

// Reusable Softobiz wordmark (matches softobiz.com white/purple z styling or custom uploaded logo)
const BrandLogo = ({ logoUrl, logoText = "Softobiz" }) => {
  if (logoUrl) {
    return (
      <img
        src={getAssetUrl(logoUrl)}
        alt={logoText || "Softobiz"}
        className="h-[30px] w-auto object-contain"
      />
    );
  }

  const label = (logoText || "Softobiz").trim();
  const endsWithZ = label.toLowerCase().endsWith("z") && label.length > 1;
  const prefix = endsWithZ ? label.slice(0, -1) : label;
  const lastChar = endsWithZ ? label.slice(-1) : "";

  return (
    <span className="inline-flex items-baseline text-[24px] font-extrabold tracking-[-0.03em] leading-none select-none">
      <span className="text-white">{prefix}</span>
      {lastChar && <span className="text-[#AA00FF]">{lastChar}</span>}
    </span>
  );
};

export default BrandLogo;
