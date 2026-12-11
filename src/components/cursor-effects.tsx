"use client";

import { useEffect } from "react";

export default function CursorEffects() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    let latestX = -1000;
    let latestY = -1000;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      latestX = event.clientX;
      latestY = event.clientY;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        root.style.setProperty("--pointer-x", `${latestX}px`);
        root.style.setProperty("--pointer-y", `${latestY}px`);
        frame = 0;
      });
    };

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      root.style.setProperty("--scroll-progress", String(progress));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="cursor-spotlight" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />
    </>
  );
}
