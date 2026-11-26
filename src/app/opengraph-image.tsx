import { ImageResponse } from "next/og";

export const alt = "Offline, marca de ropa para mujer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#4a0013", color: "#f6c3cf" }}>
        <div style={{ display: "flex", fontSize: 200, fontStyle: "italic", fontFamily: "serif", letterSpacing: -4, lineHeight: 1 }}>Offline</div>
        <div style={{ display: "flex", marginTop: 30, color: "#e3a9b8", textTransform: "uppercase", letterSpacing: 6, fontSize: 32 }}>Ropa para mujer · Pide por WhatsApp</div>
      </div>
    ),
    size,
  );
}
