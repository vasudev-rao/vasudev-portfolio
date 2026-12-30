/** Public configuration. Optional channels are rendered only when configured: the site never ships made-up links. */
export const site = {
  name: "VASUDEVRAO",
  fullName: "Vasudeva Rao",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://vasudevarao.com").replace(/\/$/, ""),
  /** True on local builds and on Vercel production; false on Vercel preview deployments, which must not be indexed. */
  indexable: !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production",
  title: "VASUDEVRAO | Data Engineer & Distributed Systems Engineer",
  description:
    "Engineering scalable data platforms, distributed systems and intelligent infrastructure. Data Engineering, Cloud Platforms, Distributed Computing and AI Infrastructure.",
  /** GitHub and LinkedIn default to the official profiles (env vars may override). The email address is supplied only through NEXT_PUBLIC_CONTACT_EMAIL. */
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  github: clean(process.env.NEXT_PUBLIC_GITHUB_URL) ?? "https://github.com/vasudev-rao/vasudev-rao",
  linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL) ?? "https://www.linkedin.com/in/vasudeva-rao-15b44a392/",
  contactUrl: clean(process.env.NEXT_PUBLIC_CONTACT_URL),
  /** GitHub account whose public repositories are listed. */
  githubUser: "vasudev-rao",
} as const;

function clean(v: string | undefined): string | null {
  const t = v?.trim();
  return t ? t : null;
}
