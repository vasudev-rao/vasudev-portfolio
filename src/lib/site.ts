export const SITE_URL = "https://www.vasudevarao.com";
export const SITE_NAME = "VASUDEVRAO";
export const PERSON = {
  name: "Vasudev Rao",
  role: "Data Engineer | Data Platform Engineering",
  email: "vasudevarao.career@gmail.com",
  github: "https://github.com/vasudev-rao",
  linkedin: "https://www.linkedin.com/in/vasudeva-rao-15b44a392/",
} as const;

export const SOCIAL_LINKS = [
  { label: "GitHub", href: PERSON.github, icon: "github" },
  { label: "LinkedIn", href: PERSON.linkedin, icon: "linkedin" },
  { label: "Email", href: `mailto:${PERSON.email}`, icon: "email" }
] as const;
