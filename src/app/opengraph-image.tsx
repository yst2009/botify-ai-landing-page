import { ImageResponse } from "next/og";

export const alt = "Botify Agents — AI Sales Agent for Real Estate on WhatsApp";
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
          justifyContent: "center",
          padding: "80px",
          background:
            "linear-gradient(135deg, #020617 0%, #064e3b 60%, #059669 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, color: "#6ee7b7", fontWeight: 700, marginBottom: 20 }}>
          Dextra-tech · Botify Agents
        </div>
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.1 }}>
          AI Sales Agent for Real Estate
        </div>
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.1, color: "#6ee7b7" }}>
          on WhatsApp, 24/7
        </div>
        <div style={{ fontSize: 30, marginTop: 32, color: "#d1fae5" }}>
          Replies in seconds · Matches your inventory · Books viewings
        </div>
      </div>
    ),
    size
  );
}
