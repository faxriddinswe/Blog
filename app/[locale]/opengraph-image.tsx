import { ImageResponse } from "next/og";

export const alt = "Faxriddin Baxtiyorov — Software Engineer · AI specialist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Latin-only on purpose: the default OG font has no Cyrillic glyphs.
export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "linear-gradient(135deg, #07090C 55%, #0d2a1a)",
        color: "#F2F5F3",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="88" height="88" viewBox="0 0 64 64">
          <path
            d="M20 12v40M20 12h26M20 32h20"
            fill="none"
            stroke="#F2F5F3"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="46" cy="12" r="6" fill="#22C55E" />
          <circle cx="40" cy="32" r="6" fill="#3B82F6" />
          <circle cx="20" cy="52" r="6" fill="#FACC15" />
        </svg>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>
          faxriddin<span style={{ color: "#22C55E" }}>swe</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          Faxriddin Baxtiyorov
        </div>
        <div style={{ fontSize: 40, color: "#22C55E", marginTop: 24 }}>
          Software Engineer · AI specialist
        </div>
      </div>
      <div style={{ fontSize: 28, color: "#9AA6B2" }}>faxriddinswe.uz</div>
    </div>,
    size,
  );
}
