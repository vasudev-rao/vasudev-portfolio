import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-wider2 text-signal-soft">404</p>
      <h1 className="text-3xl font-light">This node is not on the grid.</h1>
      <Link href="/" className="border border-white/60 px-6 py-3 text-sm uppercase tracking-wider2 hover:border-signal hover:text-signal-soft">Back to home</Link>
    </main>
  );
}
