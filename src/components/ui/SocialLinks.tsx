import { Mail } from "lucide-react";
import { site } from "@/lib/site";
import { GitHubIcon, LinkedInIcon } from "./Icons";

/** Icon links for the official channels. Each renders only when its URL exists; all external links open in a new tab with rel=noopener noreferrer. */
export function SocialLinks({ className = "", size = "h-5 w-5", labelled = false, nowrap = false }: { className?: string; size?: string; labelled?: boolean; nowrap?: boolean }) {
  type Item = { key: string; label: string; href: string; icon: React.ReactNode; external: boolean };
  const items: Item[] = [];
  if (site.linkedin) items.push({ key: "linkedin", label: "LinkedIn", href: site.linkedin, icon: <LinkedInIcon className={size} />, external: true });
  if (site.github) items.push({ key: "github", label: "GitHub", href: site.github, icon: <GitHubIcon className={size} />, external: true });
  if (site.email) items.push({ key: "email", label: "Email", href: `mailto:${site.email}`, icon: <Mail className={size} aria-hidden />, external: false });
  return (
    <ul className={`flex ${nowrap ? "flex-nowrap" : "flex-wrap"} items-center gap-x-5 gap-y-3 ${className}`}>
      {items.map((i) => (
        <li key={i.key}>
          <a href={i.href} aria-label={i.label} {...(i.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-signal-soft">
            {i.icon}{labelled && <span className="text-sm">{i.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
