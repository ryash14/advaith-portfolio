import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_URL, profile } from "@/content/profile";

export const alt = `${profile.name}: ${profile.field}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/*
  Source Serif 4 as static TTF instances (satori reads neither WOFF2 nor
  variable fonts): opsz 60 for the name, opsz 32 roman and italic for text.
  Latin-only subsets, about 32 kB each, made from src/app/fonts with fontTools.
*/
const font = (file: string) => readFile(join(process.cwd(), "src/app/og", file));

const PAPER = "#F5F7F8";
const INK = "#20272D";
const INK_2 = "#46535D";
const INK_3 = "#65737D";
const RULE = "#C4CFD5";

/**
 * The headline as word boxes (satori lays out flex boxes, not inline runs),
 * with the [[phrase]] in italic as on the site.
 */
function headline() {
  return profile.headline
    .replace(/₂/g, "2")
    .split(/\[\[(.+?)\]\]/)
    .flatMap((part, i) => part.split(/\s+/).filter(Boolean).map((word) => ({ word, italic: i % 2 === 1 })))
    .map(({ word, italic }, i) => (
      <span key={i} style={{ marginRight: "0.25em", ...(italic ? { fontFamily: "Serif Italic", fontStyle: "italic" } : {}) }}>
        {word}
      </span>
    ));
}

export default async function OpengraphImage() {
  const [display, text, italic] = await Promise.all([
    font("SourceSerif4-Display.ttf"),
    font("SourceSerif4-Text.ttf"),
    font("SourceSerif4-TextItalic.ttf"),
  ]);
  const host = SITE_URL.replace(/^https?:\/\//, "");
  const smallCaps = { fontSize: 19, letterSpacing: 2.4, color: INK_3, textTransform: "uppercase" as const };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          fontFamily: "Serif",
          padding: "84px 88px 72px",
        }}
      >
        {/* Margin column + main column, as on the site's grid */}
        <div style={{ display: "flex" }}>
          <div style={{ display: "flex", width: 236, flexShrink: 0, paddingTop: 28, paddingRight: 32, ...smallCaps, fontSize: 17, lineHeight: 1.5 }}>
            {profile.field}
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div
              style={{
                fontFamily: "Serif Display",
                fontSize: 66,
                lineHeight: 1.06,
                letterSpacing: -1.5,
                maxWidth: 820,
              }}
            >
              {profile.name}
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                marginTop: 34,
                fontSize: 33,
                lineHeight: 1.36,
                color: INK_2,
                maxWidth: 800,
              }}
            >
              {headline()}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", borderTop: `1px solid ${RULE}`, paddingTop: 24 }}>
          <div style={{ display: "flex", width: 236, flexShrink: 0, ...smallCaps, fontSize: 17, paddingTop: 4 }}>
            {profile.city.name}
          </div>
          <div style={{ display: "flex", flex: 1, justifyContent: "space-between", fontSize: 24, color: INK_2 }}>
            <div style={{ display: "flex" }}>{`${profile.now.role}, ${profile.now.org}`}</div>
            <div style={{ display: "flex", color: INK_3 }}>{host}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Serif Display", data: display, style: "normal", weight: 400 },
        { name: "Serif", data: text, style: "normal", weight: 400 },
        { name: "Serif Italic", data: italic, style: "italic", weight: 400 },
      ],
    },
  );
}
