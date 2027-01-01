import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { previewSize, type PageInfo } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

// ImageResponse renders independently of the site's CSS and next/font.
const pixel = readFile(
  join(process.cwd(), "node_modules/@fontsource/pixelify-sans/files/pixelify-sans-latin-600-normal.woff"),
);
const geist = readFile(
  join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf"),
);
const domain = new URL(siteConfig.url).hostname.replace(/^www\./, "");
const accent = "#a29bff";
const border = "#3a3d46";
const pockets = ["#7dd3fc", "#5eead4", "#fda4af", "#f0abfc"];

function shorten(text: string, limit: number) {
  if (text.length <= limit) return text;
  return text.slice(0, limit - 1).replace(/\s+\S*$/, "") + "…";
}

export async function renderPreview({ path, preview, parent }: PageInfo) {
  const { label, heading, detail, portrait, tags = [] } = preview;
  const avatar = portrait && (await readFile(join(process.cwd(), "public/images/avatar.jpg")));
  const titleSize = portrait ? 88 : heading.length < 15 ? 100 : heading.length < 24 ? 76 : 56;
  const chips = tags.filter((tag) => tag.length <= 16).slice(0, 4);

  return new ImageResponse(
    <div style={{
      display: "flex", width: "100%", height: "100%", padding: 36,
      background: "#111215", color: "#eceef2", fontFamily: "Geist",
    }}>
      <div style={{
        display: "flex", flex: 1, padding: 16, background: "#1b1c21",
        border: `4px solid ${border}`, borderRadius: 12, boxShadow: "9px 9px 0 #000",
      }}>
        <div style={{
          display: "flex", flex: 1, background: "#15161a", border: `3px solid ${border}`,
          backgroundImage: "linear-gradient(to right, #202126 1px, transparent 1px), linear-gradient(to bottom, #202126 1px, transparent 1px)",
          backgroundSize: "8px 8px",
        }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "38px 46px" }}>
            <div style={{ display: "flex", alignItems: "center", fontFamily: "Pixel", fontSize: 32, color: accent, letterSpacing: 3 }}>
              <svg width="22" height="28" viewBox="0 0 22 28" style={{ marginRight: 16 }}>
                <path fill={accent} d="M0 0h6v4h5v4h5v4h6v4h-6v4h-5v4H6v4H0z" />
              </svg>
              {label.toUpperCase()}
            </div>
            <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>
              <div style={{
                fontFamily: "Pixel", fontSize: titleSize, lineHeight: 1.05, letterSpacing: -2,
                lineClamp: 2, wordBreak: "break-word",
              }}>
                {shorten(heading, 54)}
              </div>
              <div style={{
                color: "#c9ccd5", fontSize: 33, lineHeight: 1.3, marginTop: 18,
                lineClamp: 2, wordBreak: "break-word",
              }}>
                {shorten(detail, 125)}
              </div>
              {chips.length > 0 && (
                <div style={{ display: "flex", marginTop: 28, gap: 14, overflow: "hidden" }}>
                  {chips.map((tag, index) => (
                    <div key={tag} style={{
                      display: "flex", alignItems: "center", padding: "7px 16px", fontSize: 25,
                      whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden",
                      background: "#1b1c21", border: `2px solid ${border}`, borderRadius: 6,
                    }}>
                      {path === "/resume" && (
                        <div style={{ width: 13, height: 13, marginRight: 12, background: pockets[index] }} />
                      )}
                      {tag}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div style={{
              display: "flex", alignItems: "center", borderTop: `2px solid ${border}`,
              paddingTop: 22, fontSize: 27, color: "#a3a7b3",
            }}>
              <div style={{ width: 15, height: 15, marginRight: 14, borderRadius: 8, background: "#6ee7a0" }} />
              {domain + (path === "/" || parent ? "" : path)}
              {heading !== siteConfig.name && (
                <div style={{ marginLeft: "auto", fontFamily: "Pixel" }}>{siteConfig.name}</div>
              )}
            </div>
          </div>
          {avatar && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`data:image/jpeg;base64,${avatar.toString("base64")}`}
              alt=""
              width={405}
              height={512}
              style={{ objectFit: "cover", borderLeft: `3px solid ${border}` }}
            />
          )}
        </div>
      </div>
    </div>,
    {
      ...previewSize,
      fonts: [
        { name: "Pixel", data: await pixel, weight: 400 },
        { name: "Geist", data: await geist, weight: 400 },
      ],
    },
  );
}
