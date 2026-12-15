const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "../uploads/seed");
fs.mkdirSync(dir, { recursive: true });

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function makeCardSvg(filename, c1, c2, accent, label, motif) {
  const safeLabel = escapeXml(label);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="72%" cy="28%" r="55%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  <rect width="800" height="600" fill="url(#grid)"/>
  <rect width="800" height="600" fill="url(#glow)"/>
  ${motif}
  <text x="48" y="548" fill="rgba(255,255,255,0.38)" font-family="sans-serif" font-size="14" font-weight="700" letter-spacing="3">${safeLabel}</text>
</svg>`;
  fs.writeFileSync(path.join(dir, filename), svg);
}

makeCardSvg("greenlight-bg.svg", "#080808", "#0d0816", "#AA00FF", "GREENLIGHT ARCHITECTURE", `<circle cx="650" cy="180" r="240" fill="none" stroke="#AA00FF" stroke-opacity="0.18" stroke-width="1.5"/><circle cx="650" cy="180" r="150" fill="none" stroke="#00FEA8" stroke-opacity="0.16" stroke-width="1.5"/>`);
makeCardSvg("greenlight-1.svg", "#0c0c12", "#140f1e", "#00FEA8", "APPLIED ENGINEERING", `<rect x="140" y="130" width="520" height="300" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)"/><path d="M180 210h160M180 250h260M180 290h210" stroke="#00FEA8" stroke-width="4" stroke-linecap="round"/><circle cx="570" cy="260" r="46" fill="none" stroke="#AA00FF" stroke-width="3"/><path d="M552 260l12 12 24-24" fill="none" stroke="#00FEA8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);
makeCardSvg("greenlight-2.svg", "#0b0e13", "#111820", "#AA00FF", "INTELLIGENT ENTERPRISE", `<g stroke="rgba(255,255,255,0.16)" stroke-width="1.5"><line x1="220" y1="200" x2="400" y2="140"/><line x1="400" y1="140" x2="580" y2="230"/><line x1="220" y1="200" x2="340" y2="340"/><line x1="340" y1="340" x2="580" y2="230"/><line x1="400" y1="140" x2="340" y2="340"/></g><circle cx="220" cy="200" r="18" fill="#14141c" stroke="#00FEA8" stroke-width="2.5"/><circle cx="400" cy="140" r="22" fill="#14141c" stroke="#AA00FF" stroke-width="2.5"/><circle cx="580" cy="230" r="18" fill="#14141c" stroke="#00FEA8" stroke-width="2.5"/><circle cx="340" cy="340" r="20" fill="#14141c" stroke="#BE7BFF" stroke-width="2.5"/>`);
makeCardSvg("greenlight-3.svg", "#0a0e0e", "#10161c", "#00FEA8", "AGENTIC OPERATIONS", `<rect x="130" y="150" width="160" height="100" fill="rgba(0,254,168,0.06)" stroke="#00FEA8" stroke-opacity="0.5"/><rect x="330" y="230" width="160" height="100" fill="rgba(170,0,255,0.08)" stroke="#BE7BFF" stroke-opacity="0.6"/><rect x="530" y="150" width="160" height="100" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.22)"/><path d="M290 200h40v80M490 280h40v-80" fill="none" stroke="#00FEA8" stroke-width="2.5"/>`);

makeCardSvg("case-1.svg", "#101015", "#1c1324", "#AA00FF", "AUTOMOTIVE AUCTIONS", `<path d="M120 380 L280 280 L430 310 L660 150" fill="none" stroke="#00FEA8" stroke-width="4"/><circle cx="660" cy="150" r="8" fill="#00FEA8"/><rect x="120" y="400" width="540" height="2" fill="rgba(255,255,255,0.12)"/>`);
makeCardSvg("case-2.svg", "#0d1316", "#111b22", "#00FEA8", "CLOUD & DATA", `<ellipse cx="400" cy="200" rx="140" ry="38" fill="rgba(0,254,168,0.08)" stroke="#00FEA8" stroke-opacity="0.6"/><path d="M260 200v120c0 21 63 38 140 38s140-17 140-38V200" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2"/><path d="M260 260c0 21 63 38 140 38s140-17 140-38" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>`);
makeCardSvg("case-3.svg", "#120f17", "#1a1422", "#BE7BFF", "GLOBAL CAPABILITY CENTRE", `<rect x="180" y="160" width="120" height="120" fill="rgba(170,0,255,0.12)" stroke="#BE7BFF"/><rect x="340" y="160" width="120" height="120" fill="rgba(0,254,168,0.1)" stroke="#00FEA8"/><rect x="500" y="160" width="120" height="120" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)"/>`);

makeCardSvg("testimonial-1.svg", "#131318", "#1f1829", "#BE7BFF", "CASEY ZEMAN · EASYWEBINAR", `<circle cx="400" cy="230" r="78" fill="rgba(190,123,255,0.12)" stroke="rgba(255,255,255,0.2)"/><path d="M270 430c18-72 72-104 130-104s112 32 130 104" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)"/>`);
makeCardSvg("testimonial-2.svg", "#101418", "#17202a", "#00FEA8", "ANDY JEDYNAK · CLIENTPOINT", `<circle cx="400" cy="230" r="78" fill="rgba(0,254,168,0.12)" stroke="rgba(255,255,255,0.2)"/><path d="M270 430c18-72 72-104 130-104s112 32 130 104" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)"/>`);
makeCardSvg("testimonial-3.svg", "#141118", "#211623", "#AA00FF", "CHRIS GREEN · HUNGRY JACKS", `<circle cx="400" cy="230" r="78" fill="rgba(170,0,255,0.14)" stroke="rgba(255,255,255,0.2)"/><path d="M270 430c18-72 72-104 130-104s112 32 130 104" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)"/>`);

makeCardSvg("service-1.svg", "#0d0d12", "#171122", "#AA00FF", "01 · ENTERPRISE AI", `<polygon points="400,120 530,200 530,340 400,420 270,340 270,200" fill="rgba(170,0,255,0.1)" stroke="#BE7BFF" stroke-width="2"/><circle cx="400" cy="270" r="40" fill="none" stroke="#00FEA8" stroke-width="2.5"/>`);
makeCardSvg("service-2.svg", "#0d1114", "#111b22", "#00FEA8", "02 · DATA & ANALYTICS", `<rect x="200" y="310" width="60" height="110" fill="rgba(255,255,255,0.08)"/><rect x="300" y="250" width="60" height="170" fill="rgba(190,123,255,0.25)"/><rect x="400" y="190" width="60" height="230" fill="rgba(0,254,168,0.25)" stroke="#00FEA8"/><rect x="500" y="140" width="60" height="280" fill="rgba(170,0,255,0.25)"/>`);
makeCardSvg("service-3.svg", "#0f1016", "#161a28", "#BE7BFF", "03 · CLOUD & PLATFORM", `<path d="M260 320h290a65 65 0 0 0-12-128 95 95 0 0 0-182-18 75 75 0 0 0-96 146z" fill="rgba(190,123,255,0.1)" stroke="#BE7BFF" stroke-width="2.5"/>`);
makeCardSvg("service-4.svg", "#0d1212", "#141e1d", "#00FEA8", "04 · GLOBAL CAPABILITY CENTRE", `<circle cx="400" cy="270" r="120" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="2"/><ellipse cx="400" cy="270" rx="56" ry="120" fill="none" stroke="#00FEA8" stroke-opacity="0.7" stroke-width="2"/><line x1="280" y1="270" x2="520" y2="270" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>`);

makeCardSvg("industry-1.svg", "#14100d", "#241914", "#00FEA8", "QUICK SERVICE RESTAURANTS", `<rect x="200" y="160" width="400" height="240" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.15)"/><path d="M250 240h180M250 280h260M250 320h140" stroke="#00FEA8" stroke-width="4" stroke-linecap="round"/>`);
makeCardSvg("industry-2.svg", "#101018", "#1b1628", "#BE7BFF", "RETAIL & E-COMMERCE", `<rect x="240" y="180" width="320" height="200" fill="rgba(190,123,255,0.08)" stroke="#BE7BFF" stroke-opacity="0.6"/><path d="M320 180v-24a80 80 0 0 1 160 0v24" fill="none" stroke="#00FEA8" stroke-width="3"/>`);
makeCardSvg("industry-3.svg", "#0c1416", "#132226", "#00FEA8", "HEALTHCARE", `<path d="M160 280h110l40-80 55 150 45-100 35 30h195" fill="none" stroke="#00FEA8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);
makeCardSvg("industry-4.svg", "#111216", "#1c202a", "#BE7BFF", "AUTOMOTIVE", `<path d="M180 320h440l-40-90H240z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.22)" stroke-width="2"/><circle cx="270" cy="330" r="36" fill="#0d0d12" stroke="#00FEA8" stroke-width="3"/><circle cx="530" cy="330" r="36" fill="#0d0d12" stroke="#00FEA8" stroke-width="3"/>`);
makeCardSvg("industry-5.svg", "#0c101b", "#141b30", "#00FEA8", "TECHNOLOGY & SAAS", `<rect x="210" y="140" width="380" height="260" fill="rgba(0,254,168,0.06)" stroke="#00FEA8" stroke-opacity="0.5"/><path d="M260 210l50 45-50 45M330 300h90" fill="none" stroke="#BE7BFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);

console.log("Generated all 19 seed SVG visuals");
