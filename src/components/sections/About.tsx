import { aboutAreas, aboutParagraphs, profile } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about" index="01" label="About" heading="Building the Infrastructure Behind Intelligent Systems.">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6 text-lg font-light leading-relaxed text-white/85">
          {aboutParagraphs.map((p, i) => <Reveal key={i} delay={i * 0.08}><p>{p}</p></Reveal>)}
        </div>
        <Reveal delay={0.1}>
          <dl className="space-y-6 border-l border-grid pl-8">
            <div><dt className="font-mono text-xs uppercase tracking-wider2 text-mute">Role</dt><dd className="mt-1 text-xl font-light">{profile.title}</dd></div>
            <div><dt className="font-mono text-xs uppercase tracking-wider2 text-mute">Experience</dt><dd className="mt-1 text-xl font-light">{profile.yearsExperience}</dd></div>
            <div><dt className="font-mono text-xs uppercase tracking-wider2 text-mute">Based in</dt><dd className="mt-1 text-xl font-light">{profile.location}</dd></div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider2 text-mute">Focus</dt>
              <dd className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80">
                {aboutAreas.map((a) => <span key={a} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full border border-white/60" aria-hidden />{a}</span>)}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
