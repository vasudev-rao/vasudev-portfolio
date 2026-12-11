import Link from "next/link";

export default function PageHeader({
  eyebrow,
  title,
  lead,
  back,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  back?: { href: string; label: string };
}) {
  return (
    <header className="page-header">
      <div className="container">
        {back && (
          <Link href={back.href} className="back-link">
            <i className="bi bi-arrow-left me-1" aria-hidden="true" />
            {back.label}
          </Link>
        )}
        <div>
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h1 className="page-title">{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
      </div>
    </header>
  );
}
