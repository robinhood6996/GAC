import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "GAC – Global Admissions Consultancy, study abroad consultancy in Bangladesh";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/gac-logo.jpg"));
  const logoSrc = `data:image/jpeg;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0A2A6B", padding: 72, gap: 56, alignItems: "center" }}>
        <div style={{ display: "flex", background: "#FFFFFF", borderRadius: 40, padding: 20 }}>
          <img src={logoSrc} width={300} height={300} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, color: "#FFFFFF", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#F2B233", fontWeight: 700, letterSpacing: 2 }}>STUDY ABROAD FROM BANGLADESH</div>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 800, lineHeight: 1.05 }}>Your perfect university, matched to you.</div>
          <div style={{ display: "flex", fontSize: 28, color: "#C6D3EE" }}>Admission · Student visa · Bank solvency · Documents</div>
        </div>
      </div>
    ),
    size,
  );
}
