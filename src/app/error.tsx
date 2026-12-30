"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-3xl font-light">Something went wrong.</h1>
      <button type="button" onClick={reset} className="border border-white/60 px-6 py-3 text-sm uppercase tracking-wider2 hover:border-signal hover:text-signal-soft">Try again</button>
    </main>
  );
}
