import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 80% 20%, rgba(255,75,37,0.35), transparent 55%), #050505",
          color: "#f3f1ec",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, letterSpacing: 6 }}>
          <div style={{ width: 36, height: 36, background: "#ff4b25" }} />
          <span>{site.name.toUpperCase()}</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 124,
            fontWeight: 800,
            lineHeight: 0.95,
            textTransform: "uppercase",
            letterSpacing: -2,
          }}
        >
          <span>Digital</span>
          <span style={{ color: "#f5e99a" }}>Marketing</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#a3a3a3",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          <span>{site.tagline}</span>
          <span>www.ember.agency</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
