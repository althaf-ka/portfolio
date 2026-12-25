import { ImageResponse } from "next/og";
import { SOCIAL_IMAGE } from "@/config/site";

export const dynamic = "force-static";

// A route handler, not opengraph-image.tsx: that exports a file without an
// extension, which Cloudflare Pages serves as application/octet-stream.
export function GET() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "stretch",
        background: "#09090b",
        color: "#fafafa",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
        padding: "72px 80px",
        width: "100%",
      }}
    >
      <div
        style={{
          alignItems: "center",
          display: "flex",
          fontSize: 24,
          fontWeight: 650,
          letterSpacing: "0.08em",
        }}
      >
        <span
          style={{
            background: "#a3e635",
            borderRadius: 999,
            display: "flex",
            height: 14,
            marginRight: 16,
            width: 14,
          }}
        />
        ALTHAF K.A
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: "-0.045em",
            lineHeight: 1.04,
            maxWidth: 920,
          }}
        >
          Full Stack &amp; Applied AI Engineer
        </div>
        <div
          style={{
            color: "#a1a1aa",
            display: "flex",
            fontSize: 28,
            lineHeight: 1.4,
            maxWidth: 850,
          }}
        >
          Building AI products, commerce systems, and cloud infrastructure.
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid #27272a",
          color: "#a1a1aa",
          display: "flex",
          fontSize: 22,
          justifyContent: "space-between",
          paddingTop: 28,
        }}
      >
        <span>Selected work</span>
        <span>Kerala, India</span>
      </div>
    </div>,
    { width: SOCIAL_IMAGE.width, height: SOCIAL_IMAGE.height }
  );
}
