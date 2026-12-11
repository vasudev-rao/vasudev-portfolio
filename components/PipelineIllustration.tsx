"use client";

const sources = [
  { y: 170, code: "API", label: "APIs", detail: "REST · GraphQL", accent: "#EE0000" },
  { y: 270, code: "CDC", label: "Change data", detail: "Database capture", accent: "#E7A0A0" },
  { y: 370, code: "EVT", label: "Kafka", detail: "Event streams", accent: "#EE0000" },
  { y: 470, code: "FILE", label: "Files", detail: "Batch ingestion", accent: "#E7A0A0" },
];

const outputs = [
  { y: 215, code: "01", label: "Analytics", detail: "BI & reporting" },
  { y: 320, code: "02", label: "Data products", detail: "Serving & APIs" },
  { y: 425, code: "03", label: "AI / ML", detail: "Features & models" },
];

export default function PipelineIllustration() {
  return (
    <div
      className="platform-architecture"
      role="img"
      aria-label="Reference data platform architecture showing APIs, change data capture, Kafka and files flowing through Spark processing into a governed Delta Lakehouse, then serving analytics, data products and machine learning."
    >
      <svg className="platform-architecture-svg" viewBox="0 0 1200 660" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="arch-paper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFF7F7" />
          </linearGradient>
          <linearGradient id="arch-spark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D94A4A" />
            <stop offset="100%" stopColor="#A91F1F" />
          </linearGradient>
          <linearGradient id="arch-delta" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3A3033" />
            <stop offset="100%" stopColor="#211B1E" />
          </linearGradient>
          <pattern id="arch-grain" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.8" fill="#F0DADA" opacity=".34" />
          </pattern>
          <filter id="arch-shadow" x="-25%" y="-25%" width="150%" height="160%">
            <feDropShadow dx="0" dy="8" stdDeviation="11" floodColor="#292326" floodOpacity=".09" />
          </filter>
          <filter id="arch-soft-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#292326" floodOpacity=".06" />
          </filter>
        </defs>

        <rect x="1" y="1" width="1198" height="658" rx="28" fill="url(#arch-paper)" stroke="#F0DADA" strokeWidth="1.5" />
        <rect x="1" y="1" width="1198" height="658" rx="28" fill="url(#arch-grain)" opacity=".65" />

        {/* Header */}
        <text x="48" y="54" className="arch-eyebrow">DATA PLATFORM</text>
        <text x="1152" y="54" textAnchor="end" className="arch-eyebrow">REFERENCE ARCHITECTURE / 01</text>
        <path d="M48 78 H1152" className="arch-rule" />
        <text x="48" y="116" className="arch-heading">A governed path from raw data to trusted outcomes.</text>
        <text x="1152" y="114" textAnchor="end" className="arch-subheading">BATCH + STREAMING · CLOUD-NATIVE · OBSERVABLE</text>

        {/* Section captions */}
        <text x="55" y="151" className="arch-column-label">01 / INGEST</text>
        <text x="405" y="151" className="arch-column-label">02 / PROCESS</text>
        <text x="690" y="151" className="arch-column-label">03 / STORE</text>
        <text x="1010" y="151" className="arch-column-label">04 / CONSUME</text>

        {/* Flow connectors, behind the nodes */}
        {sources.map((source) => (
          <path key={`in-${source.code}`} d={`M270 ${source.y} C320 ${source.y}, 330 320, 390 320`} className="arch-flow arch-flow-in" />
        ))}
        <path d="M570 320 H650" className="arch-flow arch-flow-core" />
        {outputs.map((output) => (
          <path key={`out-${output.code}`} d={`M870 320 C925 320, 930 ${output.y}, 980 ${output.y}`} className="arch-flow arch-flow-out" />
        ))}

        {/* Ingestion source nodes */}
        {sources.map((source, index) => (
          <g key={source.code} className="arch-node" style={{ animationDelay: `${index * 110}ms` }}>
            <rect x="48" y={source.y - 36} width="222" height="72" rx="14" fill="#FFFFFF" stroke="#F0DADA" filter="url(#arch-soft-shadow)" />
            <rect x="48" y={source.y - 36} width="5" height="72" rx="2.5" fill={source.accent} />
            <circle cx="78" cy={source.y} r="14" fill={source.accent} opacity=".16" />
            <text x="78" y={source.y + 4} textAnchor="middle" className="arch-source-code">{source.code}</text>
            <text x="105" y={source.y - 3} className="arch-node-title">{source.label}</text>
            <text x="105" y={source.y + 18} className="arch-node-detail">{source.detail}</text>
          </g>
        ))}

        {/* Processing engine */}
        <g className="arch-node arch-node-engine">
          <rect x="390" y="235" width="180" height="170" rx="24" fill="url(#arch-spark)" filter="url(#arch-shadow)" />
          <circle cx="480" cy="282" r="24" fill="#FFF9F3" opacity=".16" />
          <path d="M480 258 L487 275 L504 282 L487 289 L480 306 L473 289 L456 282 L473 275 Z" fill="#FFFFFF" />
          <text x="480" y="345" textAnchor="middle" className="arch-engine-title">SPARK</text>
          <text x="480" y="370" textAnchor="middle" className="arch-engine-sub">PROCESSING ENGINE</text>
          <text x="480" y="390" textAnchor="middle" className="arch-engine-meta">BATCH · STREAMING</text>
        </g>

        {/* Storage layer */}
        <g className="arch-node arch-node-store">
          <rect x="650" y="235" width="220" height="170" rx="24" fill="url(#arch-delta)" filter="url(#arch-shadow)" />
          <g transform="translate(760 286)" fill="none" stroke="#F0A0A0" strokeWidth="3" strokeLinejoin="round">
            <path d="M-27 -18 L0 -32 L27 -18 L0 -4 Z" />
            <path d="M-27 -5 L0 9 L27 -5" />
            <path d="M-27 8 L0 22 L27 8" />
          </g>
          <text x="760" y="345" textAnchor="middle" className="arch-store-title">DELTA LAKEHOUSE</text>
          <text x="760" y="370" textAnchor="middle" className="arch-store-sub">OPEN · TRANSACTIONAL · GOVERNED</text>
          <text x="760" y="390" textAnchor="middle" className="arch-store-meta">BRONZE  /  SILVER  /  GOLD</text>
        </g>

        {/* Consumer nodes */}
        {outputs.map((output, index) => (
          <g key={output.code} className="arch-node" style={{ animationDelay: `${index * 140}ms` }}>
            <rect x="980" y={output.y - 36} width="172" height="72" rx="14" fill="#FFFFFF" stroke="#F0DADA" filter="url(#arch-soft-shadow)" />
            <circle cx="1010" cy={output.y} r="14" fill="#EE0000" opacity=".18" />
            <text x="1010" y={output.y + 4} textAnchor="middle" className="arch-output-code">{output.code}</text>
            <text x="1037" y={output.y - 3} className="arch-node-title">{output.label}</text>
            <text x="1037" y={output.y + 18} className="arch-node-detail">{output.detail}</text>
          </g>
        ))}

        {/* Governance and quality plane */}
        <rect x="390" y="450" width="480" height="66" rx="13" fill="#FFF1F1" stroke="#EFCACA" />
        <circle cx="420" cy="483" r="13" fill="#EE0000" />
        <path d="M414 483 L419 488 L427 477" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="447" y="478" className="arch-governance-title">GOVERNANCE & QUALITY</text>
        <text x="447" y="498" className="arch-governance-detail">Catalog · Lineage · Data contracts · Observability · Access control</text>
        <path d="M760 405 V450" className="arch-governance-link" />

        {/* Bottom delivery capabilities */}
        <path d="M48 552 H1152" className="arch-rule" />
        <g className="arch-capability">
          <text x="48" y="583" className="arch-cap-label">RELIABILITY</text>
          <text x="48" y="607" className="arch-cap-detail">Retries · Checkpoints · Recovery</text>
        </g>
        <g className="arch-capability">
          <text x="405" y="583" className="arch-cap-label">PERFORMANCE</text>
          <text x="405" y="607" className="arch-cap-detail">Partitioning · Caching · Optimization</text>
        </g>
        <g className="arch-capability">
          <text x="790" y="583" className="arch-cap-label">TRUSTED DELIVERY</text>
          <text x="790" y="607" className="arch-cap-detail">Semantic models · APIs · ML features</text>
        </g>
        <text x="1152" y="637" textAnchor="end" className="arch-footer">END-TO-END DATA PLATFORM</text>
      </svg>

      <style jsx>{`
        .platform-architecture {
          width:100%;
          overflow:hidden;
          border:1px solid #F0DADA;
          border-radius:28px;
          background:#FFFFFF;
          box-shadow:0 22px 58px rgba(36,34,30,.09);
        }
        .platform-architecture-svg { display:block;width:100%;height:auto; }
        .arch-eyebrow { fill:#686168;font:700 13px "DM Sans",Arial,sans-serif;letter-spacing:2.3px; }
        .arch-rule { stroke:#F0DADA;stroke-width:1.4; }
        .arch-heading { fill:#292326;font:600 25px "Playfair Display",Georgia,serif;letter-spacing:-.5px; }
        .arch-subheading { fill:#686168;font:600 10px "DM Sans",Arial,sans-serif;letter-spacing:1.2px; }
        .arch-column-label { fill:#686168;font:800 11px "DM Sans",Arial,sans-serif;letter-spacing:1.8px; }
        .arch-flow { fill:none;stroke-width:3;stroke-linecap:round;stroke-dasharray:7 10;opacity:.82;animation:arch-flow 3s linear infinite; }
        .arch-flow-in { stroke:#EE0000; }
        .arch-flow-core { stroke:#292326;stroke-width:4; }
        .arch-flow-out { stroke:#EE0000; }
        .arch-node { animation:arch-arrive .65s cubic-bezier(.2,.8,.2,1) both; }
        .arch-source-code { fill:#292326;font:800 8px "DM Sans",Arial,sans-serif;letter-spacing:.2px; }
        .arch-node-title { fill:#292326;font:700 16px "DM Sans",Arial,sans-serif; }
        .arch-node-detail { fill:#686168;font:500 11px "DM Sans",Arial,sans-serif; }
        .arch-engine-title,.arch-store-title { fill:#FFFFFF;font:800 19px "DM Sans",Arial,sans-serif;letter-spacing:2px; }
        .arch-engine-sub { fill:#FFF7F7;font:700 10px "DM Sans",Arial,sans-serif;letter-spacing:1.4px; }
        .arch-engine-meta { fill:#FFF7F7;font:600 9px "DM Sans",Arial,sans-serif;letter-spacing:1px;opacity:.85; }
        .arch-store-sub { fill:#F0A0A0;font:700 9px "DM Sans",Arial,sans-serif;letter-spacing:1.1px; }
        .arch-store-meta { fill:#FFFFFF;font:600 9px "DM Sans",Arial,sans-serif;letter-spacing:1px;opacity:.72; }
        .arch-output-code { fill:#A91F1F;font:800 9px "DM Sans",Arial,sans-serif; }
        .arch-governance-link { stroke:#EE0000;stroke-width:2;stroke-dasharray:4 5; }
        .arch-governance-title { fill:#8F1D1D;font:800 12px "DM Sans",Arial,sans-serif;letter-spacing:1.2px; }
        .arch-governance-detail { fill:#686168;font:500 10px "DM Sans",Arial,sans-serif; }
        .arch-cap-label { fill:#292326;font:800 11px "DM Sans",Arial,sans-serif;letter-spacing:1.5px; }
        .arch-cap-detail { fill:#686168;font:500 11px "DM Sans",Arial,sans-serif; }
        .arch-footer { fill:#686168;font:700 9px "DM Sans",Arial,sans-serif;letter-spacing:1.3px; }
        @keyframes arch-flow { to { stroke-dashoffset:-68; } }
        @keyframes arch-arrive { from { opacity:0;transform:translateY(7px); } to { opacity:1;transform:translateY(0); } }
        @media (prefers-reduced-motion:reduce) {
          .arch-flow,.arch-node { animation:none!important; }
        }
        @media (max-width:700px) {
          .platform-architecture { border-radius:16px; }
        }
      `}</style>
    </div>
  );
}
