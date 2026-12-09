import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { wedding } from "@/lib/wedding";

// Link preview shown by WhatsApp, iMessage, Facebook, X, etc.
export const alt = `Wedding invitation for ${wedding.groom} and ${wedding.bride}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const plum = "#5e2d73";
const gold = "#b08d4f";
const goldDeep = "#8c6d36";

const date = new Date(wedding.date);
const fmt = (opts: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString("en-GB", { timeZone: "Africa/Accra", ...opts });
const dateLine = [
  fmt({ weekday: "long" }),
  fmt({ day: "numeric", month: "long", year: "numeric" }),
  wedding.timeLabel,
  wedding.venues[0].name,
].join("  ·  ");

const font = (file: string) => readFile(join(process.cwd(), "app/og-fonts", file));

// Great Vibes' capital "A" reads as a lowercase "a"; set initials in serif italic.
function Name({ text }: { text: string }) {
  return (
    <span style={{ display: "flex", alignItems: "baseline" }}>
      <span style={{ fontFamily: "Cormorant", fontStyle: "italic", fontSize: 135 }}>{text[0]}</span>
      <span>{text.slice(1)}</span>
    </span>
  );
}

export default async function Image() {
  const [script, caps, serif] = await Promise.all([
    font("GreatVibes.ttf"),
    font("Cinzel.ttf"),
    font("CormorantItalic.ttf"),
  ]);

  const rule = { width: 90, height: 1, background: gold };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 28,
          background: "linear-gradient(150deg, #efe3cc 0%, #faf6ee 45%, #e6d8ef 100%)",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            padding: 10,
            border: `2px solid ${gold}`,
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: `1px solid ${gold}88`,
              background: "#fbf8f2cc",
              color: plum,
            }}
          >
            <div
              style={{
                fontFamily: "Cinzel",
                fontSize: 22,
                letterSpacing: 8,
                color: goldDeep,
              }}
            >
              TOGETHER WITH OUR FAMILIES
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginTop: 18,
                fontFamily: "Great Vibes",
                fontSize: 150,
                lineHeight: 1.1,
              }}
            >
              <Name text={wedding.groom} />
              <span style={{ margin: "0 28px", fontSize: 90, color: gold }}>&amp;</span>
              <Name text={wedding.bride} />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                margin: "14px 0 26px",
              }}
            >
              <div style={rule} />
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={gold} strokeWidth="1.5">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
              <div style={rule} />
            </div>

            <div style={{ fontFamily: "Cinzel", fontSize: 28, letterSpacing: 6 }}>
              {dateLine.toUpperCase()}
            </div>

            <div
              style={{
                marginTop: 22,
                fontFamily: "Cormorant",
                fontStyle: "italic",
                fontSize: 32,
                color: goldDeep,
              }}
            >
              Kindly tap to view our invitation
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Great Vibes", data: script, weight: 400, style: "normal" },
        { name: "Cinzel", data: caps, weight: 400, style: "normal" },
        { name: "Cormorant", data: serif, weight: 400, style: "italic" },
      ],
    },
  );
}
