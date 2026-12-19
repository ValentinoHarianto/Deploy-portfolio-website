import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolioData";

export const alt = `${portfolioData.name} — ${portfolioData.role}`;
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px 76px",
          background:
            "radial-gradient(circle at 86% 18%, rgba(212, 175, 55, 0.22), transparent 46%), linear-gradient(135deg, #0a0a0a 0%, #141310 100%)",
          color: "#f5f5f0",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(212, 175, 55, 0.3)",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(212, 175, 55, 0.65)",
                background: "rgba(212, 175, 55, 0.08)",
                color: "#d4af37",
                fontSize: "20px",
                fontFamily: "sans-serif",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              {portfolioData.monogram}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                fontFamily: "sans-serif",
              }}
            >
              <span style={{ fontSize: "20px", fontWeight: 600, color: "#f5f5f0" }}>
                {portfolioData.name}
              </span>
              <span style={{ fontSize: "14px", color: "#a8aca6", letterSpacing: "0.12em" }}>
                PORTOFOLIO PRIBADI · SEMARANG
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              border: "1px solid rgba(212, 175, 55, 0.45)",
              background: "rgba(212, 175, 55, 0.1)",
              color: "#ecd078",
              fontSize: "15px",
              fontFamily: "sans-serif",
              letterSpacing: "0.04em",
            }}
          >
            {portfolioData.availability}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "78px",
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
            }}
          >
            <span>Cerita visual</span>
            <span style={{ color: "#d4af37" }}>layak terlihat.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#d0d4cf",
              fontFamily: "sans-serif",
              fontWeight: 400,
            }}
          >
            {`${portfolioData.role} · UI/UX & Web`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "22px",
            fontFamily: "sans-serif",
            fontSize: "16px",
            color: "#9fa49e",
          }}
        >
          <span>~60% Kontribusi Video · 2+ Tahun Multimedia · Teknik Informatika SCU</span>
          <span style={{ color: "#d4af37" }}>{portfolioData.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
