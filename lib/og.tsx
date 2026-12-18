import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/shared/logo";
import { palette } from "@/lib/palette";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Fredoka (SIL Open Font License, see assets/fonts/OFL.txt).
// Read once at module scope: the fonts do not depend on request data.
const fontDir = join(process.cwd(), "assets", "fonts");
const fredokaMedium = readFileSync(join(fontDir, "Fredoka-Medium.ttf"));
const fredokaBold = readFileSync(join(fontDir, "Fredoka-Bold.ttf"));

/**
 * Shared Open Graph image: sky page, blue header bar, one yellow card.
 * Used by the site default, blog posts, and project case studies.
 */
export function renderOgImage({
  eyebrow,
  title,
  footer,
  tags,
}: {
  eyebrow?: string;
  title: string;
  footer?: string;
  tags?: string[];
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 24,
          padding: 40,
          background: palette.sky,
          color: palette.ink,
          fontFamily: "Fredoka",
        }}
      >
        {/* header bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 28px",
            background: palette.blue,
            border: `5px solid ${palette.ink}`,
            borderRadius: 36,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <LogoMark size={76} />
            <div style={{ display: "flex", fontSize: 54, fontWeight: 700, color: palette.white }}>
              HerdoyDev
            </div>
          </div>
          {eyebrow ? (
            <div
              style={{
                display: "flex",
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                padding: "8px 26px",
                background: palette.yellow,
                border: `4px solid ${palette.ink}`,
                borderRadius: 999,
              }}
            >
              {eyebrow}
            </div>
          ) : (
            <div style={{ display: "flex" }} />
          )}
        </div>

        {/* title card */}
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "36px 40px",
            background: palette.yellow,
            border: `5px solid ${palette.ink}`,
            borderRadius: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: title.length > 60 ? 54 : 68,
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: 1020,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {tags && tags.length ? (
              <div style={{ display: "flex", gap: 12 }}>
                {tags.slice(0, 4).map((t) => (
                  <div
                    key={t}
                    style={{
                      display: "flex",
                      fontSize: 24,
                      fontWeight: 500,
                      padding: "4px 20px",
                      background: palette.white,
                      border: `3px solid ${palette.ink}`,
                      borderRadius: 999,
                    }}
                  >
                    {t}
                  </div>
                ))}
              </div>
            ) : null}
            <div style={{ display: "flex", fontSize: 26, fontWeight: 500 }}>
              {footer ?? "herdoydev.com"}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Fredoka", data: fredokaMedium, weight: 500, style: "normal" },
        { name: "Fredoka", data: fredokaBold, weight: 700, style: "normal" },
      ],
    }
  );
}
