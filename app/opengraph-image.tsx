import { ImageResponse } from "next/og";
import { SITE } from "@/data/site";

export const alt = SITE.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "linear-gradient(150deg,#2b3237,#101417 50%,#090c0e)", color: "#fff" }}>
        <div style={{ fontSize: 104, fontWeight: 800, lineHeight: 1.05 }}>German Engine</div>
        <div style={{ fontSize: 104, fontWeight: 800, lineHeight: 1.05, color: "#FFD000" }}>Specialists</div>
        <div style={{ display: "flex", marginTop: 34, width: 220, height: 10 }}>
          <div style={{ width: 132, height: 10, background: "#FFD000" }} />
          <div style={{ width: 88, height: 10, background: "#E51D2A" }} />
        </div>
        <div style={{ marginTop: 34, fontSize: 40, color: "#E8EBEE" }}>Rebuilt, Reconditioned Or Used Engines</div>
      </div>
    ),
    size,
  );
}
