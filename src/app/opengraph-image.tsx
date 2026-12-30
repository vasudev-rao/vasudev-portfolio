import { ImageResponse } from "next/og";

export const alt = "VASUDEVRAO: Data Engineer & Distributed Systems Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#050505", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, backgroundImage: "linear-gradient(#252525 1px, transparent 1px), linear-gradient(90deg, #252525 1px, transparent 1px)", backgroundSize: "60px 60px" }}>
        <div style={{ fontSize: 28, letterSpacing: 8, color: "#858585" }}>VASUDEVRAO</div>
        <div style={{ fontSize: 72, fontWeight: 300, marginTop: 24, lineHeight: 1.05 }}>DATA ENGINEER &amp;</div>
        <div style={{ fontSize: 72, fontWeight: 300, lineHeight: 1.05 }}>DISTRIBUTED SYSTEMS ENGINEER</div>
        <div style={{ width: 24, height: 24, borderRadius: 12, background: "#0066FF", marginTop: 40 }} />
      </div>
    ),
    size,
  );
}
