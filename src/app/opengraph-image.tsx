import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { unmark } from "@/components/Rich";

export const alt = `${profile.name}: ${profile.field}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const OVERPASS = 13;
const words = (s?: string) => unmark(s ?? "").split(/\s+/).filter(Boolean);

export default function OpengraphImage() {
  // "I build [[...]], ..." -> highlight the bracketed phrase
  const [before, phrase, after] = profile.headline.split(/\[\[(.+?)\]\]/);
  const tokens: { text: string; hl?: boolean; tail?: string }[] = [
    ...words(before).map((text) => ({ text })),
    ...words(phrase).map((text) => ({ text, hl: true })),
  ];
  const rest = words(after);
  // Keep trailing punctuation (", ") glued to the highlighted phrase.
  if (rest[0] && /^[,.;:]$/.test(rest[0])) tokens[tokens.length - 1].tail = rest.shift();
  else if (rest[0] && /^[,.;:]/.test(rest[0])) {
    tokens[tokens.length - 1].tail = rest[0][0];
    rest[0] = rest[0].slice(1);
  }
  tokens.push(...rest.filter(Boolean).map((text) => ({ text })));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fafaf8",
          color: "#17181a",
          padding: "72px 80px 64px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#64656a" }}>{profile.name}</div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 58, lineHeight: 1.18, letterSpacing: -1.4, marginTop: 28, maxWidth: 1000 }}>
            {tokens.map((t, i) => (
              <div key={i} style={{ display: "flex", marginRight: t.hl && tokens[i + 1]?.hl ? 0 : 14 }}>
                <span
                  style={
                    t.hl
                      ? { color: "#2450d3", background: "#eaeffd", padding: tokens[i + 1]?.hl ? "0 14px 0 6px" : "0 6px", borderRadius: `${tokens[i - 1]?.hl ? 0 : 10}px ${tokens[i + 1]?.hl ? 0 : 10}px ${tokens[i + 1]?.hl ? 0 : 10}px ${tokens[i - 1]?.hl ? 0 : 10}px`, marginLeft: tokens[i - 1]?.hl ? -6 : 0 }
                      : {}
                  }
                >
                  {t.text}
                </span>
                {t.tail ? <span>{t.tail}</span> : null}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {Array.from({ length: 24 }, (_, h) => (
            <div
              key={h}
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: h === OVERPASS ? "#e0a100" : "#2450d3",
                opacity: h === OVERPASS ? 1 : 0.18 + 0.6 * (1 - Math.abs(h - OVERPASS) / 14),
              }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
