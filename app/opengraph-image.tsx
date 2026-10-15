import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Tobias Heeringa — Senior Product Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://tobiasheeringa.com");

  const bgImageData = await fetch(`${baseUrl}/images/homepage_hero_background.webp`)
    .then((res) => res.arrayBuffer())
    .then((buf) => `data:image/webp;base64,${Buffer.from(buf).toString("base64")}`);

  const logoData = await fetch(`${baseUrl}/images/portfolio_logo.svg`)
    .then((res) => res.arrayBuffer())
    .then((buf) => `data:image/svg+xml;base64,${Buffer.from(buf).toString("base64")}`);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          position: "relative",
        }}
      >
        {/* Background image */}
        <img
          src={bgImageData}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        {/* Dark overlay for text legibility */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0, 3, 12, 0.55)",
            display: "flex",
          }}
        />

        {/* Content */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "32px",
          }}
        >
          {/* Logo */}
          <img
            src={logoData}
            style={{ width: "100px", height: "auto" }}
          />

          {/* Name */}
          <div
            style={{
              fontSize: "72px",
              fontWeight: 300,
              color: "#fccf9a",
              lineHeight: 1.1,
              fontFamily: "serif",
            }}
          >
            Tobias Heeringa
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: "32px",
              fontWeight: 300,
              color: "#fff5ed",
              opacity: 0.7,
              letterSpacing: "2px",
              fontFamily: "sans-serif",
            }}
          >
            Senior Product Designer — Melbourne
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
