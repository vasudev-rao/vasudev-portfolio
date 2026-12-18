import { ImageResponse } from "next/og";

export const alt = "Vasudev Rao — Data Engineer | Data Platform Engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "88px",
          background: "#1F1F1F",
          color: "#E6E6E6",
          fontFamily: "Arial, sans-serif",
          position: "relative"
        }}
      >
        <div style={{ position: "absolute", right: 70, top: 70, width: 300, height: 300, borderRadius: 300, background: "rgba(91,138,203,.16)", filter: "blur(2px)" }} />
        <div style={{ color: "#5B8ACB", fontSize: 24, letterSpacing: 8, marginBottom: 28 }}>VASUDEVRAO</div>
        <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -3 }}>Vasudev Rao</div>
        <div style={{ color: "#5B8ACB", fontSize: 34, marginTop: 18 }}>Data Engineer | Data Platform Engineering</div>
        <div style={{ color: "#E6E6E6", fontSize: 25, marginTop: 34, maxWidth: 850, lineHeight: 1.4 }}>
          Data Pipelines · Spark · Databricks · Kafka · AWS
        </div>
        <div style={{ position: "absolute", bottom: 58, color: "#E6E6E6", fontSize: 21 }}>www.vasudevarao.com</div>
      </div>
    ),
    { ...size }
  );
}
