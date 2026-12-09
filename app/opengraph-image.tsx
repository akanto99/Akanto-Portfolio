import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          backgroundColor: "#08090a",
          backgroundImage:
            "radial-gradient(circle at 25% 15%, rgba(52,211,153,0.25), transparent 45%), radial-gradient(circle at 75% 85%, rgba(52,211,153,0.12), transparent 45%)",
        }}
      >
        <svg width="88" height="88" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="rgba(255,255,255,0.04)" />
          <path
            d="M16 7v18M16 7l-7.5 18M11.4 18.4h4.6M16 16l8-9M16 16l8 9"
            stroke="#34d399"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div
          style={{ fontSize: 56, fontWeight: 700, color: "#ffffff", textAlign: "center" }}
        >
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 28, color: "#34d399", textAlign: "center" }}>
          Flutter Mobile Application & Full-Stack Developer
        </div>
      </div>
    ),
    { ...size }
  );
}
