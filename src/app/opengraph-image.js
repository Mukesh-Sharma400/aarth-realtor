import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = "Aarth Realtor: buy or rent in Navi Mumbai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#cc1e15",
        color: "#fff",
      }}
    >
      <div style={{ fontSize: 44 }}>{site.name}</div>
      <div style={{ fontSize: 124, lineHeight: 1, letterSpacing: -4, maxWidth: 1000 }}>
        Buy or rent in Navi Mumbai
      </div>
      <div style={{ fontSize: 40 }}>{site.phoneLabel}</div>
    </div>,
    size,
  );
}
