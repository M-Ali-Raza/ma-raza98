import { ImageResponse } from "next/og";

export const alt = "Muhammad Ali Raza | Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0a0a0a",
          color: "#ededed",
        }}
      >
        <div style={{ fontSize: 28, color: "#a3a3a3" }}>Full-stack developer</div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 16 }}>
          Muhammad Ali Raza
        </div>
        <div style={{ fontSize: 32, color: "#a3a3a3", marginTop: 24 }}>
          Next.js · TypeScript · Tailwind CSS
        </div>
      </div>
    ),
    size
  );
}