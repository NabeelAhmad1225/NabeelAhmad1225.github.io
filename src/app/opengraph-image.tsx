import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// The preview card shown when the site is shared on LinkedIn, Slack, WhatsApp, etc.
export const dynamic = "force-static";
export const alt = `${site.name}, ${site.role}`;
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
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fafaf7",
          color: "#16181d",
          borderTop: "14px solid #2f5a47",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#6b6e76", letterSpacing: 2 }}>
          SOFTWARE ENGINEER · LAHORE, PAKISTAN
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 34, color: "#3b3f48", marginTop: 16 }}>
            Web applications, desktop software, and offline-first systems.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#2f5a47" }}>
          React · Next.js · TypeScript · Node.js · Electron
        </div>
      </div>
    ),
    size,
  );
}
