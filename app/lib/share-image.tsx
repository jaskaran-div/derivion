import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Programme } from "@/app/data/programmes";

// Share cards (Open Graph / Twitter) for opengraph-image.tsx and
// twitter-image.tsx. They read only local files, so Next.js renders them once
// at build time.

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

const PINK = "#ED1654";
const LIME = "#A8FF24"; // Brand rule: lime only on black surfaces.
const MUTED = "#A3A3A3";

type ShareCard = {
  /** Short line above the title, e.g. "ISFT Series" or "Literacy". */
  kicker: string;
  title: string;
  /** Optional grey second line under the title. */
  subtitle?: string;
};

async function loadAssets() {
  const root = process.cwd();
  const [regular, semibold, logo] = await Promise.all([
    readFile(join(root, "assets/fonts/PlusJakartaSans-500.woff")),
    readFile(join(root, "assets/fonts/PlusJakartaSans-600.woff")),
    readFile(join(root, "public/Home/derivion-logo.png")),
  ]);
  return {
    regular,
    semibold,
    logoSrc: `data:image/png;base64,${logo.toString("base64")}`,
  };
}

function titleSize(title: string) {
  if (title.length <= 28) return 88;
  if (title.length <= 48) return 72;
  return 60;
}

export async function renderShareImage({ kicker, title, subtitle }: ShareCard) {
  const { regular, semibold, logoSrc } = await loadAssets();
  const size = titleSize(title);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#FFFFFF",
          fontFamily: "Plus Jakarta Sans",
          color: "#000000",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 80px 56px",
          }}
        >
          {/* Logo is 1600x386. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={249} height={60} alt="" />

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", fontSize: 30, fontWeight: 600 }}>
              <div style={{ width: 14, height: 14, background: PINK, marginRight: 16 }} />
              {kicker}
            </div>
            <div
              style={{
                marginTop: 24,
                fontSize: size,
                fontWeight: 600,
                lineHeight: 1.05,
                // Looser than the site's -0.045em: the image renderer narrows
                // word gaps more than browsers do.
                letterSpacing: -0.025 * size,
                maxWidth: 1040,
              }}
            >
              {title}
            </div>
            {subtitle && (
              <div
                style={{
                  marginTop: 18,
                  fontSize: 34,
                  fontWeight: 500,
                  lineHeight: 1.25,
                  color: MUTED,
                  maxWidth: 1000,
                }}
              >
                {subtitle}
              </div>
            )}
          </div>
        </div>

        <div
          style={{
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 80px",
            background: "#000000",
            color: "#FFFFFF",
            fontSize: 24,
            fontWeight: 500,
          }}
        >
          <div style={{ display: "flex" }}>www.derivion.in</div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 10, height: 26, background: PINK, borderRadius: 3, marginRight: 10 }} />
            <div style={{ width: 10, height: 36, background: LIME, borderRadius: 3 }} />
          </div>
        </div>
      </div>
    ),
    {
      ...SHARE_IMAGE_SIZE,
      fonts: [
        { name: "Plus Jakarta Sans", data: regular, style: "normal", weight: 500 },
        { name: "Plus Jakarta Sans", data: semibold, style: "normal", weight: 600 },
      ],
    },
  );
}

/** Kicker and title for a programme page card. */
export function programmeShareCard(programme: Programme): ShareCard {
  // "ISFT-Series-1: Financial Markets Foundations Certificate" →
  // kicker "ISFT Series 1", title "Financial Markets Foundations Certificate".
  const series = programme.title.match(/^ISFT-Series-(\d+):\s*(.+)$/);
  if (series) {
    return { kicker: `ISFT Series ${series[1]}`, title: series[2], subtitle: programme.tagline };
  }

  const kicker =
    programme.category === "ISFT Awards"
      ? "ISFT Award"
      : programme.category === "Young Learners"
        ? "Literacy · Young Learners"
        : programme.category === "Adult Learners"
          ? "Literacy · Adults"
          : programme.category;

  return { kicker, title: programme.title, subtitle: programme.tagline };
}
