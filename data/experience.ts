export type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  period: string;
  logo: string;
  logoAlt: string;
  description: string;
  dotColorClass: string;
  dotShadow: string;
};

export const experience: ExperienceEntry[] = [
  {
    id: "krungsri-nimble",
    role: "Software Engineer",
    company: "Krungsri Nimble",
    period: "Aug 2021 — Present",
    logo: "/images/krungsri-nimble.jpg",
    logoAlt: "Krungsri Nimble logo",
    description:
      "Develop and deliver features for mobile banking core systems, as well as internal systems such as batch agents and back-office tools. Collaborate cross-functionally in Agile/Scrum, support CI/CD, perform code reviews, and contribute to product improvements and reliability. Design and develop backend common libraries adopted by other teams to promote reuse and consistency across projects.",
    dotColorClass: "bg-accent-purple",
    dotShadow: "shadow-[0_0_12px_#a855f7]",
  },
  {
    id: "plastic-omnium",
    role: "Intern",
    company: "Plastic Omnium Auto Inergy (Thailand) Ltd",
    period: "Apr 2021 — Aug 2021",
    logo: "/images/plastic-omnium.png",
    logoAlt: "Plastic Omnium logo",
    description:
      "Gathered requirements from the logistics team and designed and developed a Windows desktop application for counting and tracking spare parts inventory. Also provided IT support for internal systems and end users.",
    dotColorClass: "bg-accent-blue",
    dotShadow: "shadow-[0_0_12px_#4285f4]",
  },
];
