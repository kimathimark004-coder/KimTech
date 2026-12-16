import { ImageResponse } from "next/og";

export const alt = "KimTech — I build systems that grow businesses.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "space-between",
        background: "#08090A",
        color: "#F2EFE6",
        padding: "82px 92px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <svg width="86" height="84" viewBox="0 0 124 120">
          <defs>
            <linearGradient id="kimtech-og-gradient" x1="49" y1="64" x2="112" y2="108">
              <stop offset="0" stopColor="#10B981" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <polygon points="12,12 38,12 38,108 12,108" fill="#F2EFE6" />
          <polygon points="84,12 112,12 77.2,56 49.2,56" fill="#F2EFE6" />
          <polygon
            points="49.2,64 77.2,64 112,108 84,108"
            fill="url(#kimtech-og-gradient)"
          />
        </svg>
        <div
          style={{ display: "flex", fontSize: 48, fontWeight: 600, letterSpacing: -2 }}
        >
          <span>Kim</span>
          <span style={{ color: "#10B981" }}>Tech</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 970 }}>
        <div
          style={{ fontSize: 74, fontWeight: 600, lineHeight: 1.08, letterSpacing: -2 }}
        >
          I build systems that grow businesses.
        </div>
        <div style={{ color: "rgba(242,239,230,0.62)", fontSize: 29 }}>
          Websites · Automations · Digital systems
        </div>
      </div>
      <div style={{ color: "rgba(242,239,230,0.62)", fontSize: 21 }}>
        Kim · Nairobi, Kenya · Remote-friendly
      </div>
    </div>,
    size,
  );
}
