import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getContent } from "@/lib/data";

export const alt = "GAC – Global Admissions Consultancy, study abroad consultancy in Bangladesh";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [logo, seo] = await Promise.all([readFile(join(process.cwd(), "public/gac-logo.jpg")), getContent("seo")]);
  const logoSrc = `data:image/jpeg;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0A2A6B", padding: 72, gap: 56, alignItems: "center" }}>
        <div style={{ display: "flex", background: "#FFFFFF", borderRadius: 40, padding: 20 }}>
          <img src={logoSrc} width={300} height={300} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, color: "#FFFFFF", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#F2B233", fontWeight: 700, letterSpacing: 2 }}>{seo.ogEyebrow}</div>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 800, lineHeight: 1.05 }}>{seo.ogTitle}</div>
          <div style={{ display: "flex", fontSize: 28, color: "#C6D3EE" }}>{seo.ogLine}</div>
        </div>
      </div>
    ),
    size,
  );
}
