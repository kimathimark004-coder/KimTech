import { ImageResponse } from "next/og";
import { getProject } from "@/lib/projects";
import { brandColors } from "@/lib/brand";

export const alt = "KimTech project case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: brandColors.page,
        color: brandColors.ink,
        padding: "72px",
        fontFamily: "sans-serif",
        border: `1px solid ${brandColors.line}`,
      }}
    >
      <div style={{ color: brandColors.green, fontSize: 28, fontWeight: 700 }}>
        KIMTECH
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ color: brandColors.faint, fontSize: 24 }}>PROJECT CASE STUDY</div>
        <div style={{ fontSize: 62, fontWeight: 700, lineHeight: 1.08 }}>
          {project?.title ?? "Digital work, built with purpose."}
        </div>
        <div style={{ color: brandColors.muted, fontSize: 26, maxWidth: 900 }}>
          {project?.summary ?? "I build systems that grow businesses."}
        </div>
      </div>
      <div style={{ color: brandColors.faint, fontSize: 20 }}>Kim · Nairobi, Kenya</div>
    </div>,
    size,
  );
}
