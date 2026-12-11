export const SITE_URL = "https://www.vasudevarao.com";
export const SITE_NAME = "VASUDEVRAO";
export const PERSON = {
  name: "Vasudev Rao",
  role: "Data Engineer | Data Platform Engineering",
  email: "vasudevarao.career@gmail.com",
  github: "https://github.com/vasudev-rao",
  linkedin: "https://www.linkedin.com/in/vasudeva-rao-15b44a392/",
  medium: "https://medium.com/@vasudevarao_dev",
  devto: "https://dev.to/vasudeva_rao_2d8f1cecf0fa",
  hashnode: "https://hashnode.com/@vasudevarao"
} as const;

export const SOCIAL_LINKS = [
  { label: "GitHub", href: PERSON.github, icon: "github" },
  { label: "LinkedIn", href: PERSON.linkedin, icon: "linkedin" },
  { label: "Medium", href: PERSON.medium, icon: "medium" },
  { label: "DEV Community", href: PERSON.devto, icon: "devto" },
  { label: "Hashnode", href: PERSON.hashnode, icon: "hashnode" },
  { label: "Email", href: `mailto:${PERSON.email}`, icon: "email" }
] as const;
