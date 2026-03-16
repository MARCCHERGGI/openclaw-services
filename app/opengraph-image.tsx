import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "OpenClaw — AI Automation That Actually Works";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a0e 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: 24 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 12,
              background: "#f59e0b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 900,
              color: "#000",
              marginRight: 16,
            }}
          >
            OC
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, color: "#fff" }}>OpenClaw</div>
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            color: "#fff",
            textAlign: "center",
            maxWidth: 800,
            lineHeight: 1.2,
            marginBottom: 20,
          }}
        >
          AI Automation That{" "}
          <span style={{ color: "#f59e0b" }}>Actually Works</span>
        </div>
        <div style={{ fontSize: 24, color: "#888", textAlign: "center", maxWidth: 600 }}>
          Custom AI agents, chatbots, and automation pipelines. Results in days, not months.
        </div>
      </div>
    ),
    { ...size }
  );
}
