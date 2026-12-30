/** Responsive left-to-right (stacked on narrow screens) flow of labelled boxes. "(planned)" steps are drawn dashed. */
export function FlowDiagram({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-3" aria-label={`Architecture: ${steps.join(", then ")}`}>
      {steps.map((s, i) => {
        const planned = /\(planned\)/.test(s);
        return (
          <li key={s} className="flex items-center gap-2">
            <span className={`border px-3 py-1.5 font-mono text-xs ${planned ? "border-dashed border-white/40 text-white/65" : "border-white/70 text-white"}`}>{s.replace(" (planned)", "")}{planned && <span className="sr-only"> (planned)</span>}</span>
            {i < steps.length - 1 && <span aria-hidden className="text-white/50">→</span>}
          </li>
        );
      })}
    </ol>
  );
}
