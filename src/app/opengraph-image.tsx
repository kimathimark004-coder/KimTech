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
        padding: "76px 88px",
        fontFamily: "sans-serif",
        position: "relative",
        borderTop: `6px solid ${brandColors.green}`,
      }}
    >
      <div
        style={{
          display: "flex",
          width: "100%",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="74" height="72" viewBox="0 0 124 120">
            <defs>
              <linearGradient
                id="kimtech-og-gradient"
                x1="49"
                y1="64"
                x2="112"
                y2="108"
              >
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
            style={{
              display: "flex",
              fontSize: 44,
              fontWeight: 600,
              letterSpacing: -1.6,
            }}
          >
            <span>Kim</span>
            <span style={{ color: brandColors.green }}>Tech</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 20,
            color: brandColors.green,
            letterSpacing: 1.5,
            border: `1px solid ${brandColors.line}`,
            padding: "10px 18px",
            borderRadius: 999,
          }}
        >
          NAIROBI · REMOTE
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 960 }}>
        <div
          style={{
            fontSize: 76,
            fontWeight: 600,
            lineHeight: 1.06,
            letterSpacing: -2.4,
          }}
        >
          I build systems that grow businesses.
        </div>
        <div style={{ color: brandColors.muted, fontSize: 28 }}>
          Websites · Business Automation · AI Assistants · Digital Systems
        </div>
      </div>

      <div
        style={{
          display: "flex",
          width: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: `1px solid ${brandColors.line}`,
          paddingTop: 24,
          color: brandColors.muted,
          fontSize: 21,
        }}
      >
        <span>Practical engineering for Kenyan &amp; international teams</span>
        <span style={{ color: brandColors.cyan }}>Start a project →</span>
      </div>
    </div>,
    size,
  );
}
