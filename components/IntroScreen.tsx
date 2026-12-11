 "use client";

import { useEffect, useState } from "react";

export default function IntroScreen() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("vasudevarao-intro-seen") === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // If storage is unavailable, show the intro normally.
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = window.setTimeout(() => {
      setLeaving(true);
      window.setTimeout(() => {
        setVisible(false);
        try {
          window.sessionStorage.setItem("vasudevarao-intro-seen", "1");
        } catch {
          // The intro still works when storage is unavailable.
        }
      }, reducedMotion ? 80 : 650);
    }, reducedMotion ? 450 : 1850);

    return () => window.clearTimeout(hold);
  }, []);

  if (!visible) return null;

  return (
    <div className={`intro-screen${leaving ? " intro-screen--leaving" : ""}`} aria-label="Vasudevarao portfolio introduction">
      <div className="intro-glow intro-glow--top" />
      <div className="intro-glow intro-glow--bottom" />
      <div className="intro-content">
        <svg className="intro-mark intro-mark--type" viewBox="0 0 180 118" role="img" aria-label="Vasudevarao VR monogram">

          <text
            x="90"
            y="88"
            textAnchor="middle"
            className="intro-vr-lettering"
            fill="#D77B5A"
          >VR</text>
          <path d="M54 105 H126" stroke="#D77B5A" strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
          <circle cx="90" cy="105" r="2.3" fill="#D77B5A" />
        </svg>
        <div className="intro-wordmark">VASUDEVARAO</div>
        <div className="intro-rule"><span /></div>
      </div>
    </div>
  );
}
