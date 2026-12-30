"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { expertise } from "@/lib/content";
import { Section } from "@/components/ui/Section";

export function Expertise() {
  const [sel, setSel] = useState(expertise[0]!.id);
  const reduce = useReducedMotion();
  const group = expertise.find((g) => g.id === sel) ?? expertise[0]!;
  return (
    <Section id="expertise" index="02" label="Technical expertise" heading="Tools, chosen for the problem.">
      <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
        <div role="tablist" aria-label="Expertise categories" className="relative flex flex-col border-l border-grid">
          {expertise.map((g) => {
            const on = g.id === sel;
            return (
              <button key={g.id} role="tab" id={`tab-${g.id}`} aria-selected={on} aria-controls="expertise-panel" type="button" onClick={() => setSel(g.id)} onMouseEnter={() => setSel(g.id)} onFocus={() => setSel(g.id)}
                className={`group relative flex items-center gap-4 py-4 pl-8 text-left text-lg font-light transition-colors ${on ? "text-white" : "text-mute hover:text-white"}`}>
                <span aria-hidden className={`absolute -left-[7px] h-3.5 w-3.5 rounded-full border transition-colors ${on ? "border-signal bg-signal" : "border-white/50 bg-ink group-hover:border-white"}`} />
                {g.title}
              </button>
            );
          })}
        </div>
        <div id="expertise-panel" role="tabpanel" aria-labelledby={`tab-${group.id}`} className="min-h-[18rem]">
          <AnimatePresence mode="wait">
            <motion.div key={group.id} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: 0.35 }}>
              <p className="max-w-2xl text-lg font-light text-white/80">{group.blurb}</p>
              <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                {group.items.map((item) => (
                  <li key={item.name} className={`group flex items-baseline gap-2 text-xl font-light transition-colors hover:text-signal-soft md:text-2xl ${item.level === "exploring" ? "text-white/65" : "text-white"}`}>
                    {item.name}
                    {item.level === "exploring" && <span className="text-xs uppercase tracking-wider2 text-mute">exploring</span>}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
