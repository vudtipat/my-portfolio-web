export type SkillCategory = {
  title: string;
  dotColorClass: string;
  chipHoverClass: string;
  delay?: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    dotColorClass: "bg-accent-blue",
    chipHoverClass: "skill-blue",
    items: ["C#", "Dart", "Javascript", "TypeScript", "Java", "Python", "Rust"],
  },
  {
    title: "Frontend",
    dotColorClass: "bg-accent-purple",
    chipHoverClass: "skill-purple",
    delay: "0.1s",
    items: ["React.js", "React Native", "Flutter", "Next.js", "Angular.js"],
  },
  {
    title: "Backend",
    dotColorClass: "bg-accent-green",
    chipHoverClass: "skill-green",
    delay: "0.2s",
    items: [".NET", "Spring Boot", "Axum", "Flask", "Express.js"],
  },
  {
    title: "Infrastructure",
    dotColorClass: "bg-accent-red",
    chipHoverClass: "skill-red",
    delay: "0.3s",
    items: [
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "OpenShift Container Platform",
      "Argo",
      "Gitlab CI",
      "Harbor",
      "Nexus",
    ],
  },
  {
    title: "Data",
    dotColorClass: "bg-accent-yellow",
    chipHoverClass: "skill-yellow",
    delay: "0.4s",
    items: [
      "Microsoft SQL Server",
      "PostgreSQL",
      "MongoDB",
      "Google Cloud Storage",
      "Firebase Cloud Storage",
      "Redis",
      "Kafka",
      "IBM MQ",
    ],
  },
  {
    title: "Practices",
    dotColorClass: "bg-accent-cyan",
    chipHoverClass: "skill-cyan",
    delay: "0.5s",
    items: [
      "Git",
      "System Design",
      "AI",
      "Agile / Scrum",
      "Code Review",
      "Performance Testing",
      "Observability",
      "Opentelemetry",
      "Dynatrace",
    ],
  },
];
