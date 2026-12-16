import { ImageResponse } from "next/og";
import { brandColors } from "@/lib/brand";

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
        background: brandColors.page,
        color: brandColors.ink,
        padding: "82px 92px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <svg width="86" height="84" viewBox="0 0 124 120">
          <defs>
            <linearGradient id="kimtech-og-gradient" x1="49" y1="64" x2="112" y2="108">
              <stop offset="0" stopColor={brandColors.green} />
              <stop offset="1" stopColor={brandColors.cyan} />
            </linearGradient>
          </defs>
          <polygon points="12,12 38,12 38,108 12,108" fill={brandColors.ink} />
          <polygon points="84,12 112,12 77.2,56 49.2,56" fill={brandColors.ink} />
          <polygon
            points="49.2,64 77.2,64 112,108 84,108"
            fill="url(#kimtech-og-gradient)"
          />
        </svg>
        <div
          style={{ display: "flex", fontSize: 48, fontWeight: 600, letterSpacing: -2 }}
        >
          <span>Kim</span>
          <span style={{ color: brandColors.green }}>Tech</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 970 }}>
        <div
          style={{ fontSize: 74, fontWeight: 600, lineHeight: 1.08, letterSpacing: -2 }}
        >
          I build systems that grow businesses.
        </div>
        <div style={{ color: brandColors.muted, fontSize: 29 }}>
          Websites · Automations · Digital systems
        </div>
      </div>
      <div style={{ color: brandColors.muted, fontSize: 21 }}>
        Kim · Nairobi, Kenya · Remote-friendly
      </div>
    </div>,
    size,
  );
}
