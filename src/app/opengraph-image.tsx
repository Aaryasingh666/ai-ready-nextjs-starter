import { ImageResponse } from "next/og";

export const alt = "AI-Ready Next.js Starter — Zero styling, AI-agent ready, Plop scaffolding";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const Image = async () => {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "white",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700, marginBottom: 24 }}>
          AI-Ready Next.js Starter
        </div>
        <div style={{ fontSize: 32, opacity: 0.85, marginBottom: 16 }}>
          Zero styling · AI-agent ready · Plop scaffolding
        </div>
        <div style={{ fontSize: 24, opacity: 0.6, marginTop: 40 }}>
          React 19 · Next.js 15 · TypeScript · Working CRUD
        </div>
      </div>
    ),
    size,
  );
}

export default Image