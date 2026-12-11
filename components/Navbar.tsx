"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/profile";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const sections = navLinks.map((item) => document.querySelector(item.href)).filter(Boolean) as Element[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible?.target.id) setActive(`#${visible.target.id}`);
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, .15, .4] });
    sections.forEach((section) => observer.observe(section));
    return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);

  return (
    <header className={`site-nav ${scrolled ? "scrolled" : ""}`}>
      <nav className="navbar container" aria-label="Primary">
        <div className="d-flex align-items-center justify-content-between w-100">
          <a href="#home" className="brand brand-wordmark" aria-label="Vasudevarao home">
            <span className="brand-monogram" aria-hidden="true">VR</span>
            <span className="brand-word">VASUDEVA<span className="brand-rao">RAO</span></span>
          </a>
          <button type="button" className="nav-toggle d-xl-none" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            <i className={`bi ${open ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
          </button>
          <div className={`nav-menu ${open ? "d-block" : "d-none"} d-xl-flex align-items-xl-center gap-xl-1`}>
            <ul className="list-unstyled d-xl-flex mb-0 me-xl-3">
              {navLinks.map((item) => <li key={item.href}><a href={item.href} onClick={() => setOpen(false)} className={`nav-link-custom ${active === item.href ? "active" : ""}`}>{item.label}</a></li>)}
            </ul>
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-brand btn-sm-x mt-3 mt-xl-0">Hire Me</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
