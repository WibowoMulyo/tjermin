import { ImageResponse } from "next/og";

export const alt = "Tjermin Marketplace";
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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #131f38 0%, #1b2a4a 55%, #26385f 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -2 }}>
          TJERMIN
        </div>
        <div style={{ marginTop: 8, fontSize: 34, color: "#1f9d63", fontWeight: 600 }}>
          Marketplace
        </div>
        <div style={{ marginTop: 28, fontSize: 32, color: "#cbd5e1" }}>
          Find your perfect thing from our premium selection.
        </div>
      </div>
    ),
    { ...size },
  );
}
