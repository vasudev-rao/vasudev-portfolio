"use client";

import dynamic from "next/dynamic";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/content";
import { useTier, webglAvailable } from "@/lib/hooks";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { CircleButton } from "./CircleButton";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => null });

/** CSS-only grid used while the scene loads, when WebGL is unavailable, or if the scene crashes. */
function StaticGrid() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden [perspective:600px]">
      <div className="absolute inset-x-[-50%] bottom-0 h-[70%] origin-bottom [transform:rotateX(62deg)] [background-image:linear-gradient(#2e2e2e_1px,transparent_1px),linear-gradient(90deg,#2e2e2e_1px,transparent_1px)] [background-size:60px_60px] [mask-image:linear-gradient(to_top,black,transparent)]" />
    </div>
  );
}

export function Hero({ hasResume, resumeHref }: { hasResume: boolean; resumeHref: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;
  const tier = useTier();
  const [gl, setGl] = useState<"checking" | "ok" | "none">("checking");
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const scroll = useRef(0);
  const labels = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => { scroll.current = v; });
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  useEffect(() => { setGl(webglAvailable() ? "ok" : "none"); }, []);
  // Progressive enhancement: text and CSS grid paint first; the WebGL scene mounts once the browser is idle after load.
  useEffect(() => {
    let cancelled = false;
    const start = () => {
      const run = () => { if (!cancelled) setReady(true); };
      const delay = tier === "mobile" ? 1500 : 300;
      const t = window.setTimeout(() => { if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 2500 }); else run(); }, delay);
      return () => window.clearTimeout(t);
    };
    let stop: (() => void) | undefined;
    if (document.readyState === "complete") stop = start();
    else { const on = () => { stop = start(); }; window.addEventListener("load", on, { once: true }); return () => { cancelled = true; window.removeEventListener("load", on); stop?.(); }; }
    return () => { cancelled = true; stop?.(); };
  }, [tier]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="home" ref={ref} aria-label="Introduction" className="relative isolate min-h-[100svh] overflow-hidden bg-ink">
      <motion.div style={{ opacity: fade }} className="absolute inset-0 -z-10" data-testid="hero-scene" data-gl={gl}>
        {gl === "ok" && ready ? (
          <ErrorBoundary fallback={<StaticGrid />}>
            <HeroScene labels={labels} tier={tier} reduced={reduced} active={visible} eventSource={ref} scroll={scroll} />
          </ErrorBoundary>
        ) : (
          <StaticGrid />
        )}
        <div ref={labels} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(5,5,5,0.85),transparent_60%)] max-sm:bg-[linear-gradient(to_bottom,rgba(5,5,5,0.92)_0%,rgba(5,5,5,0.9)_45%,transparent_75%)]" />
      </motion.div>

      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-start px-6 pb-16 pt-32 md:pt-36 md:px-12 lg:px-20">
        <motion.p initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }} className="font-mono text-xs uppercase tracking-wider2 text-mute">
          {profile.title} · {profile.location}
        </motion.p>
        <h1 className="mt-6 text-[clamp(1.7rem,4.2vw,4.2rem)] md:whitespace-nowrap font-light uppercase leading-[1.02] tracking-tight">
          {profile.headline.map((line, i) => (
            <motion.span key={line} initial={reduced ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="block">{line}</motion.span>
          ))}
        </h1>
        <motion.p initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }} className="mt-8 max-w-xl text-lg font-light leading-relaxed text-white/80 md:text-xl">{profile.tagline}</motion.p>

        <div className="pointer-events-auto mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
          <div className="lg:absolute lg:bottom-24 lg:right-20"><CircleButton href="#projects" label="Explore Projects" /></div>
          {hasResume && (
            <a href={resumeHref} download className="text-sm uppercase tracking-wider2 text-white underline decoration-grid underline-offset-8 transition-colors hover:text-signal-soft hover:decoration-signal">Download Resume</a>
          )}
        </div>
      </div>
    </section>
  );
}
