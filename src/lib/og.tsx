import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const ogAlt = `${profile.name} - Full-Stack Software Engineer`;
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

type ProjectOgInput = {
  name: string;
  tagline: string;
  tech: string[];
  category: string;
  year: string;
};

export function renderProjectOgImage({ name, tagline, tech, category, year }: ProjectOgInput) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background:
          "radial-gradient(circle at 12% 8%, rgba(99, 102, 241, 0.3), transparent 42%), #09090b",
        color: "#fafafa",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            display: "flex",
            borderRadius: 999,
            border: "1px solid rgba(255, 255, 255, 0.16)",
            background: "rgba(255, 255, 255, 0.06)",
            color: "#d4d4d8",
            fontSize: 22,
            padding: "9px 20px",
          }}
        >
          {category}
        </div>
        <div
          style={{
            display: "flex",
            borderRadius: 999,
            border: "1px solid rgba(255, 255, 255, 0.16)",
            background: "rgba(255, 255, 255, 0.06)",
            color: "#d4d4d8",
            fontSize: 22,
            padding: "9px 20px",
          }}
        >
          {year}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div
          style={{
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: "-0.045em",
            lineHeight: 1.02,
          }}
        >
          {name}
        </div>
        <div style={{ fontSize: 32, color: "#a1a1aa", letterSpacing: "-0.02em", maxWidth: 940 }}>
          {tagline}
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
          {tech.slice(0, 5).map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                borderRadius: 12,
                border: "1px solid rgba(255, 255, 255, 0.14)",
                background: "rgba(255, 255, 255, 0.04)",
                color: "#d4d4d8",
                fontSize: 22,
                padding: "8px 18px",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          paddingTop: 28,
          fontSize: 26,
          color: "#a1a1aa",
        }}
      >
        <span>{profile.website.replace(/^https?:\/\//, "")}</span>
        <span>{profile.name}</span>
      </div>
    </div>,
    ogSize,
  );
}

export function renderOgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background:
          "radial-gradient(circle at 85% 15%, rgba(99, 102, 241, 0.28), transparent 45%), #09090b",
        color: "#fafafa",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            borderRadius: 999,
            border: "1px solid rgba(52, 211, 153, 0.4)",
            background: "rgba(52, 211, 153, 0.12)",
            color: "#6ee7b7",
            fontSize: 22,
            padding: "10px 22px",
          }}
        >
          {profile.availability}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
          }}
        >
          {profile.name}
        </div>
        <div style={{ fontSize: 34, color: "#a1a1aa", letterSpacing: "-0.02em" }}>
          {`${profile.role} · ${profile.location}`}
        </div>
        <div style={{ fontSize: 26, color: "#71717a", maxWidth: 900 }}>
          NitroBrain · NitroUI · NitroOS · NitroVim
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          paddingTop: 28,
          fontSize: 26,
          color: "#a1a1aa",
        }}
      >
        <span>usmonov.tech</span>
        <span>TypeScript · React · Next.js · C# · Rust</span>
      </div>
    </div>,
    ogSize,
  );
}
