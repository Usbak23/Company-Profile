import { ImageResponse } from "next/og";
import { LOCALES, hasLocale } from "../../data/i18n";
import translations from "../../translations";

// Social preview card, one per language: /og/en and /og/id (1200×630 PNG).
const size = { width: 1200, height: 630 };

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function GET(_request, { params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return new Response("Not found", { status: 404 });
  const og = translations[lang].meta.og;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(120% 90% at 50% 0%, #0b1830 0%, #060e1c 60%, #040a15 100%)",
          color: "#e8eff8",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "linear-gradient(135deg, #39d0f2, #2f6bff)",
            }}
          />
          <div style={{ fontSize: 30, letterSpacing: -0.5 }}>Agilix IT Solutions</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -3, maxWidth: 980 }}>
            {og.headline}
          </div>
          <div style={{ fontSize: 30, color: "#93a7c1", maxWidth: 900, lineHeight: 1.35 }}>
            {og.sub}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ height: 4, width: 220, borderRadius: 4, background: "linear-gradient(90deg, #39d0f2, #2f6bff)" }} />
          <div style={{ fontSize: 26, color: "#93a7c1" }}>agilix.id</div>
        </div>
      </div>
    ),
    size
  );
}
