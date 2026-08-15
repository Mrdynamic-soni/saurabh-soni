import { ImageResponse } from "next/og";
import { hero, site } from "@/content/portfolio";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated at build time — no binary asset to keep in sync with the copy. */
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090a0d",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            color: "#6c7480",
            textTransform: "uppercase",
          }}
        >
          {site.location}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 700,
              color: "#edeef1",
              letterSpacing: -3,
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 12,
              fontSize: 40,
              color: "#7aa2f7",
            }}
          >
            {site.title}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 26,
              lineHeight: 1.45,
              color: "#98a0aa",
              maxWidth: 900,
            }}
          >
            {hero.statement}
          </div>
        </div>

        <div style={{ display: "flex", gap: 40 }}>
          {hero.proofPoints.map((point) => (
            <div
              key={point.label}
              style={{ display: "flex", fontSize: 22, color: "#6c7480" }}
            >
              {point.value}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
