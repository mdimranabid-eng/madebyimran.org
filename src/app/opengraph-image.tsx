import { ImageResponse } from "next/og";
export const alt = "Made by Imran — I tell stories. I build experiences.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "54px 64px",
        background: "#211e24",
        backgroundImage:
          "radial-gradient(ellipse at 85% 50%, #4b3c33 0%, #211e24 65%)",
        color: "#f5f1ec",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: 55,
          top: 120,
          width: 290,
          height: 350,
          display: "flex",
          transform: "rotate(12deg)",
          border: "1px solid #c9ad8650",
          borderRadius: 120,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 100,
          top: 160,
          width: 210,
          height: 270,
          display: "flex",
          transform: "rotate(-12deg)",
          border: "1px solid #c9ad8640",
          borderRadius: 100,
        }}
      />
      <div
        style={{ display: "flex", alignItems: "center", gap: 15, fontSize: 25 }}
      >
        <svg width="43" height="43" viewBox="0 0 64 64">
          <path
            d="M8 48V22h9v6c4-10 16-10 20 0 5-10 19-7 19 4v16h-9V34c0-7-10-7-10 0v14h-9V34c0-7-11-7-11 0v14Z"
            fill="#f5f1ec"
          />
          <circle cx="52" cy="12" r="5" fill="#c9ad86" />
        </svg>
        <span>made by imran.</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 76,
          letterSpacing: -4,
          lineHeight: 1.12,
          paddingBottom: 15,
        }}
      >
        <span>I tell stories.</span>
        <span style={{ color: "#d3bfa4" }}>I build experiences.</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div
          style={{
            height: 1,
            width: "100%",
            background: "#c9ad8645",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 19,
            color: "#d3bfa4",
          }}
        >
          <span>Film & Documentary</span>
          <span>Web & Mobile Apps</span>
          <span style={{ color: "#f5f1ec" }}>madebyimran.org</span>
        </div>
      </div>
    </div>,
    size,
  );
}
