import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}: ${profile.field}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const shape = (h: number) =>
  0.62 * Math.cos((2 * Math.PI * (h - 5.5)) / 24) + 0.2 * Math.cos((4 * Math.PI * (h - 7)) / 24);
const px = (h: number) => 80 + (1040 * h) / 24;
const py = (h: number) => 560 - ((shape(h) + 0.6) / 1.4) * 150;
const curve = `M${Array.from({ length: 97 }, (_, i) => `${px(i / 4).toFixed(1)} ${py(i / 4).toFixed(1)}`).join(" L")}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#ffffff",
          color: "#13233a",
          padding: "72px 80px",
          position: "relative",
        }}
      >
        <div style={{ fontSize: 64, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 900 }}>{profile.name}</div>
        <div style={{ fontSize: 30, marginTop: 24, color: "#4a5a6d" }}>{profile.field}</div>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={curve} fill="none" stroke="#0a6965" strokeWidth="5" strokeLinecap="round" />
          <line x1={px(13.5)} x2={px(13.5)} y1={330} y2={py(13.5) - 16} stroke="#c27a00" strokeWidth="2" strokeDasharray="6 8" />
          <circle cx={px(13.5)} cy={py(13.5)} r="12" fill="#c27a00" />
        </svg>
      </div>
    ),
    size,
  );
}
