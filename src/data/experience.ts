export type Experience = {
  dates: string;
  role: string;
  company: string;
  summary: string;
  tags: string[];
};

// Add verified roles here. While this list is empty, the Experience
// section and its nav link are hidden automatically (no placeholder shown).
export const experience: Experience[] = [
  // {
  //   dates: "2021 — Present",
  //   role: "Senior Data Engineer",
  //   company: "Company name",
  //   summary: "What you built, the decisions you made, measurable outcomes.",
  //   tags: ["Spark", "Databricks", "AWS"]
  // }
];
