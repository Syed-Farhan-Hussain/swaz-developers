import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.slogan}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101f38",
          color: "#f4f2ed",
          padding: "80px",
          border: "12px solid #29496d",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <span style={{ fontSize: 56, letterSpacing: 6, fontWeight: 600 }}>SWAZ</span>
          <span style={{ fontSize: 22, letterSpacing: 10, color: "#b8c3d1" }}>DEVELOPERS</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 96, lineHeight: 1 }}>We Build</span>
          <span style={{ fontSize: 96, lineHeight: 1, color: "#c5a46d" }}>Your Dreams.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#b8c3d1", letterSpacing: 4 }}>
          CONSTRUCTION &amp; ARCHITECTURE · ISLAMABAD · RAWALPINDI
        </div>
      </div>
    ),
    size,
  );
}
