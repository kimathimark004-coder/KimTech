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
        justifyContent: "space-between",
        background: "#080b0b",
        color: "#f4f8f6",
        padding: "72px",
        fontFamily: "sans-serif",
        border: "1px solid #263230",
      }}
    >
      <div style={{ color: "#40d8ae", fontSize: 30, fontWeight: 700 }}>KIMTECH</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ color: "#91a49c", fontSize: 24 }}>YOUR NEXT DIGITAL PARTNER</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
          Systems that grow businesses.
        </div>
        <div style={{ color: "#b1beb9", fontSize: 28 }}>
          Web · Automation · Digital infrastructure
        </div>
      </div>
      <div style={{ color: "#91a49c", fontSize: 20 }}>
        Kim · Nairobi, Kenya · Remote-friendly
      </div>
    </div>,
    size,
  );
}
