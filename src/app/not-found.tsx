import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container" style={{ padding: "18vh 0", minHeight: "100vh" }}>
      <div className="section-kicker">404</div>
      <h1 className="section-title">This page doesn&apos;t exist.</h1>
      <p className="prose">
        <Link className="inline-link" href="/">Go back to the portfolio</Link>
      </p>
    </main>
  );
}
