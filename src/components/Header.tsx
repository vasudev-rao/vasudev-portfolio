"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/nav";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const els = navItems.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) setActive(e.target.id); }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid || open ? "bg-ink/85 backdrop-blur-sm" : "bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 md:px-12 lg:px-20">
        <a href="#home" className="shrink-0 text-sm font-medium tracking-wider2 text-white">VASUDEVARAO</a>
        <div className="flex items-center gap-8">
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navItems.filter((n) => n.id !== "home").map((n) => (
              <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined} className={`relative whitespace-nowrap py-1 text-sm transition-colors hover:text-white ${active === n.id ? "text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-signal" : "text-white/65"}`}>{n.label}</a>
            ))}
          </nav>
          <a href="#contact" className="hidden items-center gap-1 whitespace-nowrap text-sm text-white transition-colors hover:text-signal-soft sm:inline-flex">Let&apos;s Connect <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
          <button type="button" className="-mr-2 p-2 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-grid bg-ink px-6 pb-8 pt-4 lg:hidden">
          <ul className="flex flex-col">
            {navItems.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} onClick={() => setOpen(false)} className="block border-b border-grid py-4 text-lg font-light">{n.label}</a></li>
            ))}
            <li><a href="#contact" onClick={() => setOpen(false)} className="block py-4 text-lg text-signal-soft">Let&apos;s Connect ↗</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
